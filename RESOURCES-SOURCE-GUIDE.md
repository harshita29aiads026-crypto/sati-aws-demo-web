# AWS Club SATI — Resources Library Source Guide

Last checked: 25 December 2026

This guide records the official AWS destinations used by the Resources page. Resource descriptions in the website are short editorial summaries; the linked AWS pages are authoritative for current service features, requirements, access conditions and pricing.

## Curated resources

| Website card | Official destination |
|---|---|
| AWS Cloud Essentials | https://aws.amazon.com/getting-started/cloud-essentials/ |
| Getting started with AWS | https://docs.aws.amazon.com/getting-started/ |
| AWS Skill Builder | https://aws.amazon.com/training/digital/ |
| AWS 101 Workshop | https://catalog.workshops.aws/aws101/ |
| Amazon EC2 | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html |
| Amazon S3 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html |
| AWS Lambda | https://docs.aws.amazon.com/lambda/latest/dg/welcome.html |
| Amazon VPC | https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html |
| AWS IAM | https://docs.aws.amazon.com/IAM/latest/UserGuide/getting-started.html |
| Amazon RDS | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html |
| Amazon Bedrock | https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html |
| AWS Architecture Center | https://aws.amazon.com/architecture/ |
| AWS Well-Architected Framework | https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html |
| AWS Certification Exam Prep | https://aws.amazon.com/certification/certification-prep/ |
| AWS Pricing Calculator | https://calculator.aws/ |
| AWS Free Tier FAQs | https://aws.amazon.com/free/free-tier-faqs/ |

## Important accuracy and cost notes

- AWS Skill Builder includes self-paced digital training, but individual resources and hands-on experiences can have different access conditions. Users should check the current course listing before starting.
- AWS Certification preparation includes free practice-question sets and exam-prep courses; some additional practice resources, labs or exams may require a subscription.
- AWS Workshops can provision billable resources. Read the workshop's own cost notes and cleanup instructions before following a lab in an AWS account.
- AWS account plans, Free Tier eligibility, credits, included services and pricing can change. The page deliberately links users to current AWS Free Tier FAQs and the AWS Pricing Calculator rather than making static claims about what will be free.
- AWS Pricing Calculator estimates do not guarantee the final bill. Actual charges depend on usage and other pricing factors described by AWS.
- The three learning paths on the page are suggested sequences assembled by AWS Club SATI. They are not official AWS curricula, certification paths or guarantees of exam readiness.

## Editing the resource catalogue

Edit `js/resources.js`. Each item in the `resources` array contains:

- `id`: unique anchor ID, used by learning-path links.
- `title` and `subtitle`: card headings.
- `description`: a concise summary.
- `topic` and `topicLabel`: filter category and displayed category name.
- `level`: `beginner`, `intermediate` or `advanced`.
- `format` and `formatLabel`: filter format and displayed format.
- `mark`: short decorative label shown in the card.
- `tags`: extra words included in search.
- `url`: official external destination.

When adding a new item, use a real, verified URL and make sure its `topic` and `format` values match the options in `resources.html`.
