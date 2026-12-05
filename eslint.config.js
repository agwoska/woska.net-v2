const js = require('@eslint/js');
const globals = require('globals');
const react = require('eslint-plugin-react');
const reactHooks = require('eslint-plugin-react-hooks');
const jsxA11y = require('eslint-plugin-jsx-a11y');
const importPlugin = require('eslint-plugin-import');

module.exports = [
  // replaces .eslintignore (node_modules is ignored by default)
  { ignores: ['build/', 'public/', '*.config.js'] },

  js.configs.recommended,
  react.configs.flat.recommended,
  jsxA11y.flatConfigs.recommended,
  importPlugin.flatConfigs.recommended,

  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    settings: {
      react: { version: 'detect' },
      'import/resolver': { node: { extensions: ['.js', '.jsx'] } },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // carried over from .eslintrc.js
      'linebreak-style': 0,
      'react/jsx-filename-extension': 0,
      'indent': 0,
      'react/jsx-indent': 0,
      'quote-props': [1, 'consistent-as-needed'],
      'no-multiple-empty-lines': [1, { max: 3 }],
      'no-use-before-define': 2,
      'vars-on-top': 1,
      'no-var': 1,
      'prefer-const': 1,
      'comma-spacing': 1,
      'spaced-comment': 1,
      'arrow-spacing': 1,
      'constructor-super': 1,
      'no-this-before-super': 1,
      'no-dupe-class-members': 2,
      'block-scoped-var': 2,
      'class-methods-use-this': 2,
    },
  },
];
