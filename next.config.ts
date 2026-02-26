/* import type { NextConfig } from "next";

const nextConfig: NextConfig = {
 
  reactCompiler: true,
};

export default nextConfig; */
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig = {};

export default withNextIntl(nextConfig);