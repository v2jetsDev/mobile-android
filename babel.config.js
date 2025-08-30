// module.exports = {
//   presets: ['module:@react-native/babel-preset'],
// };

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          hooks: './src/hooks',
          config: './src/config',
          routes: './src/routes',
          utils: './src/utils',
          stores: './src/stores',
          envs: './src/envs',
          repo: './src/repo',
          models: './src/models',
          'models/*': './src/models/*',
          ui: './src/ui',
          assets: './assets'
        },
        extensions: ['.js', '.jsx', '.ts', '.tsx', '.json']
      }
    ],
    'react-native-reanimated/plugin'
  ],
};


