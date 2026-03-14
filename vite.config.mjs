import { defineConfig } from 'vite'
// 第四阶段开始引入 Vite：
// - 提供更现代的前端开发服务器
// - 支持更快的浏览器预览
// - 让这个学习工程不仅能在 Node CLI 里运行，也能在浏览器里预览
export default defineConfig({
  build: {
    outDir: 'dist-web'
  }
})
