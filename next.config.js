module.exports = {
  reactStrictMode: true,
  // Next 12's child-process build workers stalled on Vercel while
  // collecting page data. Use a single worker thread instead.
  experimental: {
    cpus: 1,
    workerThreads: true
  },
  staticPageGenerationTimeout: 180
};
