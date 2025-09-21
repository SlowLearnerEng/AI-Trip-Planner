#!/bin/bash

# This script is used to bootstrap the development environment.

# Install dependencies
pnpm install

# Build shared library
(cd libs/shared && pnpm build)
