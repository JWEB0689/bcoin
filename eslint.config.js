const js = require('@eslint/js');
const { FlatCompat } = require('@eslint/eslintrc');
const path = require('path');
const { fileURLToPath } = require('url');

const compat = new FlatCompat();

module.exports = [
  ...compat.extends('./.eslintrc.json')
];
