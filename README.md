# trip-planner-mvp

A monorepo for a production-ready MVP of an AI-powered trip planner.

## Architecture

This monorepo is managed with pnpm workspaces and contains the following packages:

-   `apps/web`: Next.js frontend with TypeScript, Tailwind CSS, and i18n.
-   `services/api`: Node.js + Express REST API for backend logic.
-   `services/worker`: Node.js worker for background jobs.
-   `libs/shared`: Shared TypeScript types and utilities.
-   `infra`: Docker and Kubernetes configuration.
-   `scripts`: Helper scripts for development.
-   `tests`: End-to-end and unit tests.

## How to Run

1.  **Install dependencies:**
    ```bash
    pnpm install
    ```
2.  **Set up environment variables:**
    Copy `.env.example` to `.env` and fill in the required values.
3.  **Bootstrap the development environment:**
    ```bash
    bash scripts/bootstrap.sh
    ```
4.  **Start the development servers:**
    ```bash
    pnpm dev
    ```
