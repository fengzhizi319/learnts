import { defineConfig } from 'vitest/config'
// Vitest 复用 Vite 的生态，适合当前这种 TypeScript 工程：
// - 启动快
// - 配置简单
// - 对 ES Module / TS 支持自然
export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/run-tests.ts'],
    exclude: ['tests/type-smoke.ts']
  }
})
