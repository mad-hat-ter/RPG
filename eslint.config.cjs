            const globals = require("globals");
            const js = require("@eslint/js");
            const eslintPluginImport = require('eslint-plugin-import');

            module.exports = [
              {
                ignores: ["dist/"],
              },
              {
                files: ["src/**/*.js"],
                languageOptions: {
                  globals: {
                    ...globals.browser,
                    // ...globals.node,
                  },
                  ecmaVersion: 2015,
                  sourceType: "module", 
                },
                plugins: {
                  import: eslintPluginImport,
                },
                rules: {
                  ...js.configs.recommended.rules,
                  'import/no-unresolved': 'error',
                  'import/extensions': ['error', 'ignorePackages', {
                    js: 'never',
                    jsx: 'never',
                    mjs: 'never',
                  }],
                  'import/prefer-default-export': 'off',
                  'no-console': 'off',
                },
              },
            ];
