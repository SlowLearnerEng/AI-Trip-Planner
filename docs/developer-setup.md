# Developer Setup

This guide explains how to set up your local development environment.

## 1. Prerequisites

- Node.js (v18+)
- pnpm
- Google Cloud SDK
- Firebase CLI

## 2. Google Cloud Project

1. Create a new GCP project.
2. Enable the following APIs:
   - Vertex AI API
   - Maps JavaScript API
   - BigQuery API
3. Create a service account with the following roles:
   - Vertex AI User
   - BigQuery User
4. Download the service account key as a JSON file.

## 3. Firebase Project

1. Create a new Firebase project.
2. Add a web app to get your Firebase configuration.

## 4. Environment Variables

Copy `.env.example` to `.env` and fill in the following values:

- `NEXT_PUBLIC_MAPS_API_KEY`: Your Google Maps API key.
- `GOOGLE_APPLICATION_CREDENTIALS`: Path to your GCP service account key file.
- `FIREBASE_PROJECT_ID`: Your Firebase project ID.
- `FIREBASE_ADMIN_KEY_PATH`: Path to your Firebase admin SDK key file.
- `EMT_API_KEY`: Your EMT API key.
- `RAZORPAY_KEY_ID`: Your Razorpay key ID.
- `RAZORPAY_KEY_SECRET`: Your Razorpay key secret.
- `DATABASE_URL`: Your PostgreSQL connection string.
- `SENTRY_DSN`: Your Sentry DSN.
