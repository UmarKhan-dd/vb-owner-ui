import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin({
  // './next-intl.config.ts',
  requestConfig: "./i18n/request.ts",
});

const nextConfig: NextConfig = {
  /* config options here */
};

// export default nextConfig;
export default withNextIntl(nextConfig);
