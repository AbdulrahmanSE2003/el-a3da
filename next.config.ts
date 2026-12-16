import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  turbopack: {},
  allowedDevOrigins: ["192.168.1.8:3000", "192.168.1.8", "192.168.43.207"],
}

export default nextConfig
