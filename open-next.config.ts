// OpenNext (AWS: S3 + Lambda behind CloudFront). Built in CI with `npx @opennextjs/aws build`; no package dependency.
// Server function streams responses; incremental cache in S3, tag cache in DynamoDB, revalidation queue in SQS
// (OpenNext defaults). Types: OpenNextConfig from "@opennextjs/aws/types/open-next.js".
const config = {
  default: {
    override: {
      wrapper: "aws-lambda-streaming",
    },
  },
};

export default config;
