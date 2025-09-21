#!/bin/bash

# This script is used to start the local development stack.

# Start Redis
docker-compose -f infra/docker-compose.yml up -d redis

# Start the worker
(cd services/worker && pnpm dev)
