---
title: "Sourcebound"
subtitle: "Hybrid RAG platform"
category: "DOCUMENT INTELLIGENCE"
summary: "Ask questions about your documents. Follow every answer back to its source."
order: 1
draft: false
github: "https://github.com/c-sidd/hybrid-rag-platform"
live: "https://sourcebound-demo.vercel.app"
technologies: ["React", "FastAPI", "PostgreSQL", "pgvector", "Redis", "Gemini API"]
---

## Overview

A document research workspace that combines semantic search with exact text matching. Upload a text-based PDF or explore the sample documents, ask a question, and inspect the passages behind a streamed answer.

## What it does

- Hybrid retrieval combines vector and full-text search using Reciprocal Rank Fusion.
- Answers stream into the workspace with page-level source citations.
- Guest sessions, query limits, and caching support the public demo.
- An evaluation workflow compares retrieval approaches on a labeled PDF corpus.

## How it works

- PDF extraction & chunking
- Semantic + full-text retrieval
- Rank fusion
- Streamed answer & citations

## Notes

The demo uses temporary guest sessions and text-based PDFs. Scanned documents need OCR, which is not included.
