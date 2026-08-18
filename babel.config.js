module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    plugins: [
      'react-native-reanimated/plugin',
      [
        'module-resolver',
        {
          alias: {
            '@app': './src/app',
            '@core': './src/core',
            '@shared': './src/shared',
            '@features': './src/features',
          },
        },
      ],
    ],
  };
};
