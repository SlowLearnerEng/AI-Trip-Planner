# Production Deployment

This guide explains how to deploy the application to production.

## Vercel + Google Cloud Run

- **Web App (Next.js):** Deploy the `apps/web` package to Vercel.
- **API Server (Express):** Deploy the `services/api` package to Google Cloud Run.
- **Worker:** Deploy the `services/worker` package to Google Cloud Run.

## Environment Variables

Make sure to set the environment variables in your Vercel and Cloud Run configurations.
