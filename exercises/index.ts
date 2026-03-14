type Exercise = {
  title: string
  targetFile: string
  goal: string
  hints: string[]
}

// 练习列表保持“由浅入深”的顺序：
// 1~4 是第一阶段基础语法
// 5~8 是第二阶段进阶语法
// 9~12 是第三阶段高级类型
// 13~16 是第四阶段工程化实践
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
  },
  {
    title: '练习 9：给 keyof + mapped types 再加一个类型工具',
    targetFile: 'src/11-keyof-mapped-types.ts',
    goal: '新增一个 mapped type，例如把所有字段都改成字符串描述，或者把字段都包装成 getter。',
    hints: ['先观察 `FieldValidationState<T>` 和 `GetterMap<T>` 的写法', '尝试用 `[K in keyof T]` 遍历所有键']
  },
  {
    title: '练习 10：自己写一个 conditional type',
    targetFile: 'src/12-conditional-infer.ts',
    goal: '新增一个类型，例如 `IsArray<T>`、`UnwrapArray<T>` 或 `LastArgument<T>`。',
    hints: ['先从 `T extends U ? X : Y` 开始', '如果要提取内部类型，试着用 `infer`']
  },
  {
    title: '练习 11：扩展 utility types 实战',
    targetFile: 'src/13-utility-types.ts',
    goal: '新增一个自定义工具类型，例如 `NullableFields<T>`、`StringKeys<T>` 或 `WritableKeys<T>`。',
    hints: ['可以组合 `keyof`、mapped types、`NonNullable` 等已有能力', '试着让运行示例里也打印你的新类型对应的数据']
  },
  {
    title: '练习 12：给 TypedEventBus 再添加一个高级能力',
    targetFile: 'src/14-advanced-generics-practice.ts',
    goal: '新增 `once()`、`off()` 或 `emitMany()` 等方法，并保持事件名与 payload 的类型绑定。',
    hints: ['重点是让 `eventName` 和 `payload` 继续关联', '可以复用 `EventName<TEventMap>` 和 `EventPayload<TEventMap, K>`']
  },
  {
    title: '练习 13：给浏览器页面加一个新卡片或新按钮',
    targetFile: 'src/main.ts',
    goal: '在第四阶段的 Vite 页面中新增一个交互项，例如“只运行装饰器章节”或“显示推荐命令”。',
    hints: ['先看 `stages` 数组的数据结构', '再看按钮事件和 `runStageById()` 的关联方式']
  },
  {
    title: '练习 14：再补一条 Vitest 测试',
    targetFile: 'tests/run-tests.ts',
    goal: '为一个你新加的类型工具、函数或事件总线能力补一条测试。',
    hints: ['保持 `describe` / `it` 的结构', '尽量让测试名写出业务意图']
  },
  {
    title: '练习 15：调整 ESLint 规则并观察效果',
    targetFile: 'eslint.config.mjs',
    goal: '给某类文件加一个规则例外，或者启用一个你想尝试的新规则。',
    hints: ['先理解为什么 `namespace` 和装饰器示例需要单独处理', '修改后执行 `npm run lint`']
  },
  {
    title: '练习 16：调整 Prettier 配置',
    targetFile: '.prettierrc.json',
    goal: '修改格式化策略，例如切换单双引号或 trailing comma，然后运行格式检查。',
    hints: ['修改后执行 `npm run format:check` 或 `npm run format`', '观察它和 ESLint 在职责上的区别']
  }
]

console.log('TypeScript 练习模式\n')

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
console.log('5. 第三阶段推荐重点阅读：`src/11-keyof-mapped-types.ts` 到 `src/14-advanced-generics-practice.ts`')
console.log('6. 第四阶段推荐重点阅读：`src/main.ts`、`vite.config.mjs`、`vitest.config.mjs`、`eslint.config.mjs`')




