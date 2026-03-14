type Exercise = {
  title: string
  targetFile: string
  goal: string
  hints: string[]
}

const exercises: Exercise[] = [
  {
    title: '练习 1：给变量补充类型标注',
    targetFile: 'src/01-primitives.ts',
    goal: '观察基础类型、元组、枚举、unknown 的写法。尝试自己新增一个 `Role` 值并让类型检查通过。',
    hints: ['先看 `BasicProfile` 接口', '再看 `createProfileSummary` 如何消费类型']
  },
  {
    title: '练习 2：改造函数签名',
    targetFile: 'src/02-functions.ts',
    goal: '把 `buildGreeting` 扩展成支持第三个可选参数，例如 `punctuation?: string`。',
    hints: ['注意默认参数和可选参数的搭配', '同步更新返回字符串']
  },
  {
    title: '练习 3：新增一种 Shape',
    targetFile: 'src/04-unions-generics.ts',
    goal: '给 `Shape` 再加一个 `triangle`，并在 `getArea` 中实现面积计算。',
    hints: ['保持 `kind` 字段作为可辨识联合标记', '别忘了让 `switch` 的穷尽检查继续成立']
  },
  {
    title: '练习 4：扩展类能力',
    targetFile: 'src/05-classes.ts',
    goal: '新增一个 `Teacher` 类，继承 `Person`，并实现自己的 `getRole()`。',
    hints: ['参考 `Student` 的写法', '试着加入一个自己的字段和方法']
  }
]

console.log('TypeScript 第一阶段练习模式\n')

for (const [index, exercise] of exercises.entries()) {
  console.log(`${index + 1}. ${exercise.title}`)
  console.log(`   文件: ${exercise.targetFile}`)
  console.log(`   目标: ${exercise.goal}`)
  console.log(`   提示: ${exercise.hints.join('；')}`)
  console.log('')
}

console.log('建议方式：')
console.log('1. 先执行 `npm run dev` 看完整示例输出')
console.log('2. 再打开上面的目标文件动手修改')
console.log('3. 每改一次都执行 `npm run typecheck` 验证类型是否正确')
