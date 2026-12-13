---
title: "Syncra"
subtitle: "Personal S3 file manager"
category: "CLOUD STORAGE"
summary: "A simpler way to work with your S3 files."
order: 5
draft: false
github: "https://github.com/c-sidd/Syncra"
live: "https://syncra-opal-nine.vercel.app"
technologies: ["React", "Vite", "PostgreSQL", "AWS S3", "boto3"]
---

## Overview

A cloud storage manager that connects to your own AWS S3 bucket. It provides a web interface for uploading, downloading, organizing, and deleting files without repeatedly opening the AWS console.

## What it does

- Connect an S3 bucket and manage files through a React interface.
- Create nested folders and upload files directly to S3.
- Download files through short-lived presigned URLs.
- Configure storage lifecycle transitions and keep objects isolated by user.

## How it works

- Connect your S3 bucket
- Organize & upload files
- Access with presigned URLs
- Configure lifecycle rules

## Notes

You need your own S3 bucket and an IAM identity with the required permissions to use the storage features.
