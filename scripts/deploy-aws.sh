#!/usr/bin/env bash
# Deploy the OpenNext build (.open-next/, from `npx @opennextjs/aws build`) to AWS: static assets + cache to S3,
# tag cache to DynamoDB, server + revalidation Lambda code, then a CloudFront invalidation.
# Used by .github/workflows/deploy-aws.yml; runs the same locally with AWS credentials for the account.
#
# Required env: ASSETS_BUCKET SERVER_FUNCTION REVALIDATION_FUNCTION TAG_TABLE CLOUDFRONT_DISTRIBUTION_ID [AWS_REGION]
set -euo pipefail
: "${ASSETS_BUCKET:?}" "${SERVER_FUNCTION:?}" "${REVALIDATION_FUNCTION:?}" "${TAG_TABLE:?}" "${CLOUDFRONT_DISTRIBUTION_ID:?}"
export AWS_REGION="${AWS_REGION:-us-east-1}"
O=.open-next
[ -d "$O/server-functions/default" ] || { echo "no $O build: run npx @opennextjs/aws build first" >&2; exit 1; }
WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT
log() { printf '\n== %s\n' "$*"; }

log "static assets -> s3://$ASSETS_BUCKET/_assets"
# hashed build files: cached for a year; everything else: browsers revalidate, CloudFront keeps it until invalidated.
# No --delete: pages already open in a browser keep loading the previous build's chunks.
aws s3 sync "$O/assets/_next/static" "s3://$ASSETS_BUCKET/_assets/_next/static" --only-show-errors \
  --cache-control "public,max-age=31536000,immutable"
aws s3 sync "$O/assets" "s3://$ASSETS_BUCKET/_assets" --only-show-errors --exclude "_next/static/*" \
  --cache-control "public,max-age=0,s-maxage=31536000,must-revalidate"

log "prerendered cache -> s3://$ASSETS_BUCKET/_cache"
aws s3 sync "$O/cache" "s3://$ASSETS_BUCKET/_cache" --only-show-errors

log "tag cache -> dynamodb $TAG_TABLE"
python3 - "$O/dynamodb-provider/dynamodb-cache.json" "$TAG_TABLE" "$WORK" <<'PY'
import json, subprocess, sys, time
src, table, work = sys.argv[1:4]
items = json.load(open(src))
for i in range(0, len(items), 25):
    req = {table: [{"PutRequest": {"Item": it}} for it in items[i:i + 25]]}
    for attempt in range(6):
        path = f"{work}/batch.json"
        json.dump(req, open(path, "w"))
        out = subprocess.run(["aws", "dynamodb", "batch-write-item", "--request-items", f"file://{path}", "--output", "json"],
                             check=True, capture_output=True, text=True).stdout
        req = json.loads(out).get("UnprocessedItems") or {}
        if not req:
            break
        time.sleep(2 ** attempt)
    else:
        sys.exit("dynamodb: unprocessed items left")
print(f"{len(items)} tag items written")
PY

deploy_fn() { # <function> <bundle dir>
  log "lambda $1 <- $2"
  python3 - "$2" "$WORK/$1.zip" <<'PY'
import os, sys, zipfile
src, dst = sys.argv[1:3]
with zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for root, _, files in os.walk(src, followlinks=True):
        for f in files:
            p = os.path.join(root, f)
            z.write(p, os.path.relpath(p, src))
PY
  aws lambda update-function-code --function-name "$1" --zip-file "fileb://$WORK/$1.zip" \
    --query '[FunctionName,CodeSize,LastUpdateStatus]' --output text
  aws lambda wait function-updated-v2 --function-name "$1"
}
deploy_fn "$SERVER_FUNCTION" "$O/server-functions/default"
deploy_fn "$REVALIDATION_FUNCTION" "$O/revalidation-function"

log "cloudfront invalidation $CLOUDFRONT_DISTRIBUTION_ID"
aws cloudfront create-invalidation --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" --paths "/*" \
  --query 'Invalidation.[Id,Status]' --output text
log "done (build $(cat "$O/assets/BUILD_ID" 2>/dev/null || echo ?))"
