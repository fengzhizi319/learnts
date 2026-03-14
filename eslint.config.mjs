import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'

// 第四阶段引入 ESLint：
// 目的不是“为了加工具而加工具”，
// 而是帮助你在学习 TypeScript 的同时，逐步形成更稳定的代码质量习惯。
export default tseslint.config(
  {
    ignores: ['dist/**', 'dist-web/**', 'coverage/**', 'node_modules/**', '.idea/**']
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['index.js'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'commonjs',
      globals: {
        ...globals.node
      }
    },
    rules: {
      '@typescript-eslint/no-require-imports': 'off'
    }
  },
  {
    files: ['**/*.ts'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.browser
      }
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off'
    }
  },
  {
    files: ['src/08-namespaces.ts'],
    rules: {
      '@typescript-eslint/no-namespace': 'off'
    }
  },
  {
    files: ['src/10-decorators.ts'],
    rules: {
      '@typescript-eslint/no-unsafe-declaration-merging': 'off'
    }
  }
)


