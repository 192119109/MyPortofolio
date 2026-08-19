import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',          // <-- WAJIB: Mengubah Next.js jadi HTML Statis
  images: {
    unoptimized: true,       // <-- WAJIB: Agar gambar tetap jalan tanpa server Node
  },
};

export default nextConfig;
