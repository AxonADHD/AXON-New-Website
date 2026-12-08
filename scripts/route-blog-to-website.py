#!/usr/bin/env python3
"""Send the blog pages to the website and leave only /blog/wp-* on WordPress (CloudFront behaviors).

    python3 route-blog-to-website.py                   # preview only, changes nothing
    python3 route-blog-to-website.py --apply           # back up the config, change it, invalidate /blog*
    python3 route-blog-to-website.py --restore FILE    # put a backup back

Needs the AWS CLI signed in to the AXON account (AWS CloudShell already is), or the manual
GitHub Actions workflow .github/workflows/route-blog-cloudfront.yml.
The backup holds only the cache behaviors (the only part this script changes), so it contains no
origin secrets; restoring puts those behaviors back into the distribution's current config.
The distribution is managed with Terraform: make the same change there, or the next apply undoes this one.
"""
import copy
import json
import os
import subprocess
import sys
import tempfile
import time

DISTRIBUTION = "E3SKFG1BHEBDF3"
WP_PATTERN = "blog/wp-*"


def aws(*args):
    return subprocess.run(["aws", "cloudfront", *args, "--output", "json"], check=True, capture_output=True, text=True).stdout


def current():
    data = json.loads(aws("get-distribution-config", "--id", DISTRIBUTION))
    return data["DistributionConfig"], data["ETag"]


def path(behavior):
    return behavior["PathPattern"].lstrip("/")


def plan(config):
    """Return (new config, removed patterns, added?). Stops if the setup is not the one this script understands."""
    behaviors = config.get("CacheBehaviors", {}).get("Items", [])
    pages = [b for b in behaviors if path(b).startswith("blog") and not path(b).startswith("blog/wp-")]
    if not pages:
        sys.exit("No behavior sends blog pages anywhere special. Nothing changed. "
                 "Either this is already done, or a function or edge rule does the routing.")
    origins = {b["TargetOriginId"] for b in pages}
    if len(origins) != 1 or config["DefaultCacheBehavior"]["TargetOriginId"] in origins:
        sys.exit(f"Unexpected setup (blog origins: {sorted(origins)}). Nothing changed.")

    new = copy.deepcopy(config)
    items = [b for b in behaviors if b not in pages]
    added = not any(path(b) == WP_PATTERN for b in items)
    if added:
        # copy the broadest blog behavior, so WordPress keeps the same methods, cookies and caching
        template = next((b for b in pages if path(b) == "blog/*"), pages[0])
        wordpress = copy.deepcopy(template)
        wordpress["PathPattern"] = WP_PATTERN
        # same place in the list as the first blog behavior; narrower blog/wp-... rules before it still win
        position = len([b for b in behaviors[: behaviors.index(pages[0])] if b not in pages])
        items.insert(position, wordpress)
    new["CacheBehaviors"] = {"Quantity": len(items), "Items": items}
    return new, [b["PathPattern"] for b in pages], added


def update(config, etag):
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
        json.dump(config, f)
    try:
        aws("update-distribution", "--id", DISTRIBUTION, "--distribution-config", f"file://{f.name}", "--if-match", etag)
    finally:
        os.unlink(f.name)
    print("Waiting for CloudFront to roll the change out (a few minutes)...")
    aws("wait", "distribution-deployed", "--id", DISTRIBUTION)
    aws("create-invalidation", "--distribution-id", DISTRIBUTION, "--paths", "/blog*")


def main():
    args = sys.argv[1:]
    if args[:1] == ["--restore"] and len(args) == 2:
        with open(args[1]) as f:
            saved = json.load(f)
        config, etag = current()
        print("Behaviors now:     ", [b["PathPattern"] for b in config["CacheBehaviors"]["Items"]])
        # older backups were the whole config; new ones are {"CacheBehaviors": ...}
        config["CacheBehaviors"] = saved["CacheBehaviors"]
        print("Behaviors restored:", [b["PathPattern"] for b in config["CacheBehaviors"]["Items"]])
        update(config, etag)
        print("Restored.")
        return
    if args not in ([], ["--apply"]):
        sys.exit(__doc__)

    config, etag = current()
    new, removed, added = plan(config)
    print("Behaviors now:  ", [b["PathPattern"] for b in config["CacheBehaviors"]["Items"]])
    print("Behaviors after:", [b["PathPattern"] for b in new["CacheBehaviors"]["Items"]])
    print("Moves to the website:", removed, "| adds for WordPress:", WP_PATTERN if added else "(already there)")
    if not args:
        print("\nPreview only. Nothing changed. Run again with --apply to make the change.")
        return

    backup = f"cloudfront-backup-{int(time.time())}.json"
    with open(os.open(backup, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "w") as f:
        json.dump({"DistributionId": DISTRIBUTION, "ETag": etag, "CacheBehaviors": config["CacheBehaviors"]}, f, indent=2)
    print(f"Backup of the cache behaviors saved to {backup}")
    update(new, etag)
    print(f"Done. To undo: python3 {sys.argv[0]} --restore {backup}")


if __name__ == "__main__":
    main()
