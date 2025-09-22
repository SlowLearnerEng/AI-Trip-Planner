import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import loggingMiddleware from './middlewares/loggingMiddleware';
import v1Routes from './routes/v1';

const app = express();

// Initialize Sentry only if DSN is provided
if (process.env.SENTRY_DSN) {
  const Sentry = require('@sentry/node');
  const { ProfilingIntegration } = require('@sentry/profiling-node');
  
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    integrations: [
      new Sentry.Integrations.Http({ tracing: true }),
      new Sentry.Integrations.Express({ app }),
      new ProfilingIntegration(),
    ],
    tracesSampleRate: 1.0,
    profilesSampleRate: 1.0,
  });

  app.use(Sentry.Handlers.requestHandler());
  app.use(Sentry.Handlers.tracingHandler());
} else {
  console.log('SENTRY_DSN not found, skipping Sentry initialization.');
}

const port = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());
app.use(loggingMiddleware);

app.use('/api/v1', v1Routes);

app.listen(port, () => {
  console.log(`API listening at http://localhost:${port}`);
});

export default app; // For testing