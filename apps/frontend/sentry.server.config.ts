// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import {
  consoleLoggingIntegration,
  init,
  serveTunnelIntegration,
} from "@sentry/nextjs";

init({
  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,

  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Forwards the browser's `tunnel: true` envelopes to Sentry.
  integrations: [
    consoleLoggingIntegration({ levels: ["info", "warn", "error"] }),
    serveTunnelIntegration(),
  ],

  // Adjust this value in production, or use tracesSampler for greater control
  tracesSampleRate: 1,

  // Uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: process.env.NODE_ENV === 'development',
});
