// src/sentry.ts
import * as Sentry from "@sentry/react";
import { BrowserTracing } from "@sentry/tracing";

Sentry.init({
  dsn: "https://0d261147e757567939f28714f684a4e1@sentry.solutions-apps.com/3",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
    tracesSampleRate: 1,
    debug: false,

});

