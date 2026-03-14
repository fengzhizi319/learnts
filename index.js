try {
  require('./dist/src/index.js')
} catch {
  console.log('这是一个 TypeScript 学习工程。')
  console.log('请先执行：npm install')
  console.log('然后运行：npm run dev')
}
