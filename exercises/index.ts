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
  },
  {
    title: '练习 5：自己写一个类型守卫',
    targetFile: 'src/07-advanced-type-guards.ts',
    goal: '新增一个 `isApiError()` 类型守卫，并在示例函数中使用它。',
    hints: ['返回值要写成 `response is ApiError`', '观察 if 分支内编译器是否能推断出 `code` 和 `message`']
  },
  {
    title: '练习 6：给 namespace 再扩展一个工具函数',
    targetFile: 'src/08-namespaces.ts',
    goal: '在 `LearningToolkit.Validators` 里新增一个校验函数，例如判断字符串是否包含数字。',
    hints: ['注意函数要写在 namespace 内部', '试着在 `runNamespacesLesson()` 里打印结果']
  },
  {
    title: '练习 7：扩充声明文件中的资源类型',
    targetFile: 'src/types/learning-resources.d.ts',
    goal: '给 `LearningResources.Resource` 新增一个可选字段，例如 `author?: string`，并同步更新 `src/09-declaration-files.ts`。',
    hints: ['声明文件只描述类型，不生成运行时代码', '修改后执行 `npm run typecheck` 看类型是否一致']
  },
  {
    title: '练习 8：添加一个新的方法装饰器',
    targetFile: 'src/10-decorators.ts',
    goal: '新增一个装饰器，让方法返回值自动加上前缀或后缀。',
    hints: ['参考 `logExecution()` 包装原方法的方式', '思考泛型和 `TypedPropertyDescriptor` 的作用']
  }
]

console.log('TypeScript 第二阶段练习模式\n')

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
console.log('4. 第二阶段推荐重点阅读：`src/07-advanced-type-guards.ts` 到 `src/10-decorators.ts`')
