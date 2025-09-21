#!/bin/bash

# Install dependencies
echo "Installing dependencies..."
pnpm install

# Build workspaces
echo "Building workspaces..."
pnpm -r build

echo "
Bootstrap complete. Next steps:
1. Copy .env.example to .env and fill in the values.
2. Run 'scripts/start-dev.sh' to start the development environment.
"