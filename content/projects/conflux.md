---
title: "Conflux"
subtitle: "Multi-account cloud workspace"
category: "CLOUD & BACKEND"
summary: "Your Google Drive accounts. One workspace."
order: 3
draft: false
github: "https://github.com/c-sidd/Conflux"
live: "https://conflux-black.vercel.app"
technologies: ["React", "TypeScript", "FastAPI", "SQLAlchemy", "PostgreSQL", "Redis", "Celery", "Google Drive API"]
---

## Overview

Conflux brings files from personal, work, and university Google Drive accounts into a single file explorer. It keeps files in their original accounts while organizing metadata, account connections, and storage visibility in one place.

## What it does

- Connect multiple Google accounts through OAuth and identify the source account of each file.
- Browse folders, filter accounts, and see combined storage quotas.
- Place uploads in the connected account with the most available capacity, with manual override.
- Coordinate file operations and background synchronization with encrypted refresh-token storage.

## How it works

- Connect Google accounts
- Sync file metadata
- Browse a unified workspace
- Manage files across accounts

## Notes

The current phase focuses on Google Drive. Other storage providers and collaborative document editing are outside this phase.
