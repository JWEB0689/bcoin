const js = require('@eslint/js');
const compat = require('@eslint/eslintrc');
const path = require('path');

const legacyConfigPath = path.resolve(__dirname, '.eslintrc.json');
const jsFile = new compat.FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended
});

module.exports = [
  ...jsFile.extends(legacyConfigPath)
];
