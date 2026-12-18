import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";

const isProduction = process.env.VERCEL_ENV === "production";

// No release is created outside production, but @sentry/nextjs drops the release options when the
// release has no name, and on Vercel the plugin then creates a deploy for the missing release
// ("Failed to create deploy: 404"). An empty fallback name keeps these options without tagging
// events with a release, and every release step is off.
const nonProductionRelease = {
  deploy: false,
  finalize: false,
  name: process.env.SENTRY_RELEASE ?? "",
  setCommits: false,
} as const;

const nextConfig: NextConfig = {
  allowedDevOrigins: ["kd.hausofweb.dev"],
  experimental: {
    optimizePackageImports: ["@kduprey/config"],
  },
  images: {
    remotePatterns: [
      { hostname: "via.placeholder.com" },
      { hostname: "api-us-east-1.graphcms.com" },
      { hostname: "media.graphassets.com" },
      { hostname: "cdn.sanity.io" },
    ],
  },
  redirects() {
    return [
      {
        destination: "/Kenton-Duprey.pdf",
        permanent: true,
        source: "/resume",
      },
    ];
  },
  transpilePackages: ["@kduprey/db"],
};

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://github.com/getsentry/sentry-webpack-plugin#options
  org: "haus-of-web",
  project: "kentonduprey-site",
  release: {
    create: isProduction,
    ...(process.env.SENTRY_RELEASE ? { name: process.env.SENTRY_RELEASE } : {}),
    // `vercel deploy` builds remotely without a .git dir, so the deploying
    // workflow passes the commit SHA in explicitly.
    ...(process.env.SENTRY_COMMIT_SHA
      ? {
          setCommits: {
            commit: process.env.SENTRY_COMMIT_SHA,
            repo: "hausofweb/kentonduprey-site",
          },
        }
      : {}),
    ...(isProduction ? {} : nonProductionRelease),
  },
  sentryUrl: "https://sentry.hausofweb.com",
  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,
  sourcemaps: {
    injectDebugIds: isProduction,
    upload: isProduction,
  },

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/
  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: false,
    },
  },

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,
});
