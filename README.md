# aws-static-website-hosting
Hosting a static website on AWS using S3, Cloudfront, Certificate Manager, Godaddy.
## Architecture Diagram

```
                Internet Users
                       │
                       ▼
                Domain (example.com)
                 DNS - GoDaddy
                       │
                       ▼
            Amazon CloudFront CDN
            (Content Delivery Network)
                       │
                       ▼
           Amazon S3 Static Website
                Hosting Bucket
                       │
                       ▼
            HTML | CSS | JS Files
```

## AWS Services Used

- Amazon S3 – Static website hosting
- Amazon CloudFront – CDN for faster content delivery
- AWS Certificate Manager – SSL certificate generation
- GoDaddy – Domain name and DNS management

- ## AWS Deployment Screenshots 

![deployment screenshots](screenshots/architecture.png)
