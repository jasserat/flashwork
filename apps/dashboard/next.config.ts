import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
    images: {
        // keep your existing fixed hosts
        domains: ["storage.flashwork.ca", "app.7shifts.com"],
        // add wildcard for rackcdn subdomains
        remotePatterns: [
            {
                protocol: "https",
                hostname: "*.ssl.cf1.rackcdn.com",
                pathname: "/**",
            },
            // (optional) if you also load from Shopify CDN, uncomment:
            // { protocol: "https", hostname: "cdn.shopify.com", pathname: "/**" },
        ],
    },
    webpack: (config: any) => {
        config.resolve.alias = {
            ...config.resolve.alias,
            "@repo/api": path.resolve(__dirname, "../../packages/api/src"),
            "@repo/db": path.resolve(__dirname, "../../packages/db/src"),
            "@repo/types": path.resolve(__dirname, "../../packages/types/src"),
            "@repo/axios": path.resolve(__dirname, "../../packages/axios/src"),
        };
        return config;
    },
};

export default nextConfig;
