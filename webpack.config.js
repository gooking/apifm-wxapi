const path = require('path')

module.exports = {
  mode: 'production',
  target: 'node',
  entry: { index: path.resolve(__dirname, 'src/index.js') },
  output: {
    path: path.resolve(__dirname, 'miniprogram_dist'),
    filename: '[name].js',
    libraryTarget: 'commonjs2',
    clean: true,
    environment: { arrowFunction: false, const: false, destructuring: false, forOf: false, optionalChaining: false, templateLiteral: false, bigIntLiteral: false, dynamicImport: false, module: false },
  },
  module: {
    rules: [{
      test: /\.js$/i,
      exclude: /node_modules/,
      use: {
        loader: 'babel-loader',
        options: {
          presets: [['@babel/preset-env', { targets: { ie: '11' }, modules: 'commonjs' }]],
        },
      },
    }],
  },
  optimization: { minimize: false },
}


