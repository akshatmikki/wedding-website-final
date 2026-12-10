/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // NEXT_DIST se alag build folder (dev server chalte hue bhi build ho sake)
  distDir: process.env.NEXT_DIST || ".next",
  async headers() {
    return [
      { source: "/:file(.*\.(?:webp|jpg|jpeg|png|svg|mp3|mp4|woff2))", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // JS hamesha ?v=<build> ke saath mangti hai, har deploy pe naya URL, isliye lamba cache safe hai
      { source: "/js/:file*.js", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};
export default nextConfig;
