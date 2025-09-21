#!/bin/bash

# Set default environment variables for local development
export FIREBASE_EMULATOR_HOST="localhost:8080"
export GOOGLE_CLOUD_PROJECT="demo-trip-planner"

# Start Firebase emulators
firebase emulators:start --only auth,firestore,storage --import=./firebase-data --export-on-exit & 

# Start the development servers
echo "Starting web, api, and worker..."
pnpm -r --parallel dev