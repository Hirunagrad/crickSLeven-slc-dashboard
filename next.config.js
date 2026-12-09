module.exports = {
  reactStrictMode: true,
  // Next 12 starts one build worker per CPU. On Vercel's many-core build
  // machines those workers stalled while collecting page data, so keep the
  // pool small and allow a little more time per page.
  experimental: {
    cpus: 2,
    workerThreads: false
  },
  staticPageGenerationTimeout: 180
};
