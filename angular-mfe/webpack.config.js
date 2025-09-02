const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');

module.exports = {
  output: {
    uniqueName: 'angularMfe',
    publicPath: 'auto'
  },
  optimization: { runtimeChunk: false },
  plugins: [
    new ModuleFederationPlugin({
      name: 'angularMfe',
      filename: 'remoteEntry.js',
      exposes: {
        './Module': './src/bootstrap.ts'
      },
      shared: {
        '@angular/core': { singleton: true, strictVersion: true },
        '@angular/common': { singleton: true, strictVersion: true },
        '@angular/platform-browser': { singleton: true, strictVersion: true }
      }
    })
  ]
};
