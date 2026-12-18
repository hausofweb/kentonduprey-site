import bundleAnalyzer from "@next/bundle-analyzer";
import { withSentryConfig } from "@sentry/nextjs/config";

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
};

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig = withBundleAnalyzer({
  allowedDevOrigins: ["kd-cms.hausofweb.dev"],
  experimental: {
    optimizePackageImports: ["@kduprey/config"],
  },
  reactStrictMode: false,
});

export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  release: {
    create: isProduction,
    name: process.env.SENTRY_RELEASE,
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
  sentryUrl: process.env.SENTRY_URL,
  silent: !process.env.CI,
  sourcemaps: {
    injectDebugIds: isProduction,
    upload: isProduction,
  },
  webpack: {
    automaticVercelMonitors: true,
    treeshake: {
      removeDebugLogging: false,
    },
  },
  widenClientFileUpload: true,
});
