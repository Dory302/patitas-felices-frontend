module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    files: [
      { pattern: 'src/**/*.spec.js', watched: true },
    ],
    preprocessors: {
      'src/**/*.spec.js': ['esbuild'],
    },
    esbuild: {
      bundle: true,
      sourcemap: 'inline',
      target: 'es2020',
    },
    reporters: ['progress'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: false,
    browsers: ['ChromeHeadless'],
    singleRun: true,
    concurrency: Infinity,
  });
};