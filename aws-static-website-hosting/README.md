# AWS Static Website Hosting with Custom Domain

## Project Overview

This project demonstrates how to deploy a static website on AWS using multiple cloud services.
The website is built using HTML, CSS, and JavaScript and hosted using Amazon S3 Static Website Hosting.

To improve performance and security, the website is delivered globally through Amazon CloudFront CDN and secured using an SSL certificate from AWS Certificate Manager. A custom domain is integrated using GoDaddy DNS.

---

# Architecture

User
→→
Domain (GoDaddy DNS)
→→
Amazon CloudFront CDN
→→
Amazon S3 Static Website Hosting

---

# Requirements

Before starting the project, the following requirements are needed:

* AWS Account
* Domain name (example.com)
* Basic knowledge of HTML/CSS
* AWS Management Console access
* DNS access to the domain (GoDaddy)

Development tools used:

* Visual Studio Code
* Web Browser
* GitHub (for documentation)

---

# Step 1 – Create Static Website Files

Using Visual Studio Code, create the website files.

Example structure:

## Project Folder Structure

```
aws-static-website-hosting
├── index.html
├── places.html
├── travel.html
├── food.html
├── itparks.html
├── temples.html
├── css
│   └── style.css
├── js
│   └── main.js
├── images
└── README.md
```

These files will be uploaded to the S3 bucket.

---

# Step 2 – Create an Amazon S3 Bucket

Open AWS Management Console.

Navigate to:
Services → Amazon S3

Steps:

1. Click **Create Bucket**
2. Enter bucket name
   example.com
3. Select AWS Region
4. Disable **Block All Public Access**
5. Create the bucket

---

# Step 3 – Upload Website Files

Open the created bucket.

Steps:

1. Click **Upload**
2. Upload all website files
3. Ensure files like:

index.html
style.css
images
javascript files

are uploaded successfully.

---

# Step 4 – Enable Static Website Hosting

Inside the bucket:

1. Go to **Properties**
2. Scroll to **Static Website Hosting**
3. Click **Enable**

Configuration:

Index document:
index.html

Save changes.

S3 will generate a **Website Endpoint**, for example:

example.com.s3-website-us-east-1.amazonaws.com

This endpoint will later be used as the **CloudFront origin domain**.

---

# Step 5 – Configure Bucket Permissions

To allow public access to website files:

1. Go to **Permissions**
2. Disable public access block
3. Make objects publicly readable

This allows users to access the static website files.

---

# Step 6 – Request SSL Certificate

Navigate to AWS Certificate Manager.

Steps:

1. Click **Request Certificate**
2. Select **Request a Public Certificate**
3. Add domain names

example.com
[www.example.com](http://www.example.com)

4. Choose **DNS Validation**

AWS will generate **CNAME validation records**.

---

# Step 7 – Add DNS Validation Records in GoDaddy

Open GoDaddy.

Navigate to:

My Products → Domain → Manage DNS

Add the provided CNAME records from AWS Certificate Manager.

Example:

Name: randomstring.example.com
Type: CNAME
Value: randomstring.acm-validations.aws

Wait until certificate status changes to:

Issued

---

# Step 8 – Create CloudFront Distribution

Navigate to Amazon CloudFront.

Steps:

1. Click **Create Distribution**
2. Set **Origin Domain** as the S3 website endpoint

example.com.s3-website-us-east-1.amazonaws.com

3. Configure settings:

Default root object
index.html

4. Add **Alternate Domain Names**

example.com
[www.example.com](http://www.example.com)

5. Select the SSL certificate from AWS Certificate Manager

6. Create distribution

CloudFront will generate a distribution domain like:

dxxxxx.cloudfront.net

---

# Step 9 – Configure GoDaddy DNS

Open GoDaddy DNS settings.

Add a CNAME record:

Type: CNAME
Name: www
Value: dxxxxx.cloudfront.net

This connects the domain to the CloudFront distribution.

---

# Step 10 – Test the Website

After DNS propagation, open:

https://www.example.com

The website should now load through:

CloudFront → S3 Static Website

---

# Key Features of This Architecture

* Static website hosting using Amazon S3
* Global CDN delivery using CloudFront
* Custom domain integration
* HTTPS security using SSL certificates
* DNS configuration using GoDaddy

---

# Learning Outcomes

Through this project the following AWS skills were practiced:

* Creating and configuring S3 buckets
* Managing bucket permissions
* Enabling static website hosting
* Generating SSL certificates
* DNS validation process
* CloudFront distribution configuration
* Integrating custom domains with AWS

---

# Future Improvements

* CI/CD pipeline using GitHub Actions
* Infrastructure as Code using Terraform
* Monitoring using CloudWatch
* DNS management using Route53

---

# Author

Suraj Jagtap
