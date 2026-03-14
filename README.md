# TypeScript 学习测试工程

这是一个适合**从零开始学习 TypeScript**，并逐步过渡到**第二阶段进阶语法**、**第三阶段高级类型**、**第四阶段工程化实践**的小型实验项目。

目标不是做复杂业务，而是把常用、重要、最值得先掌握的 TS 语法拆成可运行的小章节，方便你一边看、一边改、一边验证。

## 学习内容覆盖

项目当前覆盖这些核心主题：

### 第一阶段：基础入门

1. **基础类型**：`string`、`number`、`boolean`、数组、元组、枚举、`unknown`
2. **函数**：参数类型、默认参数、可选参数、剩余参数、函数类型、重载
3. **对象类型**：`interface`、`type`、`readonly`、可选属性、交叉类型
4. **联合类型与泛型**：可辨识联合、类型缩窄、泛型函数、泛型约束、`Partial` / `Pick` / `Omit`
5. **类与模块**：`class`、`extends`、`implements`、访问修饰符、getter、static、模块导入导出
6. **异步**：`Promise`、`async/await`、异步状态类型

### 第二阶段：进阶主题

7. **类型守卫进阶**：`typeof`、`in`、`instanceof`、自定义类型守卫、断言函数、`never` 穷尽检查
8. **命名空间**：`namespace`、嵌套 namespace、与 ES Module 的区别
9. **声明文件**：`.d.ts`、`declare`、全局类型、类型查询 `typeof`
10. **装饰器**：类装饰器、方法装饰器、装饰器工厂、声明合并

### 第三阶段：高级类型

11. **keyof 与 mapped types**：`keyof`、索引访问类型、mapped types、键重映射
12. **conditional types 与 infer**：条件类型、分发行为、`infer` 提取
13. **utility types**：内置工具类型、自定义工具类型、键过滤与重映射
14. **高级泛型实战**：强类型事件总线、事件名到 payload 的类型绑定

### 第四阶段：工程化版

15. **Vite 浏览器预览**：新增 Web 入口，既能保留 CLI 学习方式，也能在浏览器中总览阶段结构并点击运行示例
16. **Vitest 测试体系**：把运行时测试迁移到标准测试框架
17. **ESLint + Prettier**：引入代码质量与格式化工具
18. **工程化脚本**：补充 `lint`、`format`、`check`、`dev:web`、`build:web`、`preview` 等脚本

### 自由实验区

19. **Sandbox**：自由试验区，方便自己改代码观察类型提示

## 目录结构

```text
learnts/
├─ index.js                # 兼容入口，未构建时给出提示
├─ package.json
├─ tsconfig.json
├─ README.md
├─ src/
│  ├─ index.ts             # 学习入口
│  ├─ 01-primitives.ts
│  ├─ 02-functions.ts
│  ├─ 03-objects.ts
│  ├─ 04-unions-generics.ts
│  ├─ 05-classes.ts
│  ├─ 06-async.ts
│  ├─ 07-advanced-type-guards.ts
│  ├─ 08-namespaces.ts
│  ├─ 09-declaration-files.ts
│  ├─ 10-decorators.ts
│  ├─ 11-keyof-mapped-types.ts
│  ├─ 12-conditional-infer.ts
│  ├─ 13-utility-types.ts
│  ├─ 14-advanced-generics-practice.ts
│  ├─ main.ts              # 第四阶段浏览器入口
│  ├─ sandbox.ts
│  ├─ styles.css
│  ├─ lib/
│  │  └─ calculator.ts
│  ├─ types/
│  │  └─ learning-resources.d.ts
│  └─ utils/
│     └─ lesson.ts
├─ exercises/
│  ├─ index.ts             # 练习任务清单
│  └─ README.md            # 第二、三、四阶段练习说明
├─ index.html              # Vite 入口 HTML
├─ vite.config.mjs
├─ vitest.config.mjs
├─ eslint.config.mjs
├─ .prettierrc.json
├─ .prettierignore
└─ tests/
   ├─ run-tests.ts         # Vitest 运行时测试
   └─ type-smoke.ts        # 第三阶段类型烟雾测试（由 typecheck 覆盖）
```

## 安装与运行

先安装依赖：

```bash
npm install
```

### 1) 直接运行所有学习示例

```bash
npm run dev
```

### 2) 查看练习任务

```bash
npm run exercise
```

### 3) 只做类型检查

```bash
npm run typecheck
```

### 4) 编译后再运行

```bash
npm run build
npm run start
```

### 5) 运行示例测试

```bash
npm test
```

### 6) 启动浏览器预览（第四阶段）

```bash
npm run dev:web
```

### 7) 运行 Lint / 格式化 / 工程化检查

```bash
npm run lint
npm run format:check
npm run check
```

## 推荐学习顺序

建议你按下面顺序学习：

1. 先运行 `npm run dev`，建立整体印象
2. 打开 `src/01-primitives.ts`
3. 按顺序读到 `src/06-async.ts`
4. 继续进入第二阶段：`src/07-advanced-type-guards.ts` -> `src/10-decorators.ts`
5. 再进入第三阶段：`src/11-keyof-mapped-types.ts` -> `src/14-advanced-generics-practice.ts`
6. 最后进入第四阶段：查看 `src/main.ts`、`vite.config.mjs`、`vitest.config.mjs`、`eslint.config.mjs`
7. 再去 `src/sandbox.ts` 自己修改
8. 配合 `npm run exercise` 做小练习
9. 每次修改后执行 `npm run check`

## 推荐动手方式

你可以这样练：

- 给 `src/01-primitives.ts` 新增一个角色类型
- 给 `src/02-functions.ts` 的函数加一个新参数
- 给 `src/04-unions-generics.ts` 新增一种图形
- 给 `src/05-classes.ts` 新增一个 `Teacher` 类
- 给 `src/07-advanced-type-guards.ts` 新增一个自定义类型守卫
- 给 `src/08-namespaces.ts` 的 namespace 再扩展一个工具函数
- 修改 `src/types/learning-resources.d.ts`，观察声明文件如何影响普通 `.ts` 文件
- 给 `src/10-decorators.ts` 再新增一个装饰器
- 给 `src/11-keyof-mapped-types.ts` 新增一个 mapped type
- 给 `src/12-conditional-infer.ts` 新增一个自己的 `infer` 提取类型
- 给 `src/13-utility-types.ts` 新增一个自定义工具类型
- 给 `src/14-advanced-generics-practice.ts` 的 `TypedEventBus` 扩展一个高级能力
- 给 `src/main.ts` 的浏览器页面再新增一个交互面板
- 给 `tests/run-tests.ts` 再补一条 Vitest 用例
- 调整 `eslint.config.mjs` 或 `.prettierrc.json`，观察工程规则如何影响代码风格
- 在 `src/sandbox.ts` 里故意写错类型，观察编辑器报错

## 第二阶段重点说明

如果你已经把第一阶段看完，建议第二阶段特别关注下面几点：

### 1. 类型守卫为什么重要？

因为 TypeScript 只能根据“你写出来的运行时判断”来推断分支内的类型。
你越会写类型守卫，联合类型就越好用。

### 2. namespace 现在还值得学吗？

值得学，但不建议当成现代项目默认方案。
它更像是“看懂旧代码”的必修课。

### 3. 声明文件解决什么问题？

当一个值来自“外部世界”——例如第三方库、全局变量、环境注入脚本——
TypeScript 需要有人告诉它：这个东西长什么样。
`.d.ts` 就是在做这件事。

### 4. 装饰器最容易卡在哪？

最容易卡在“运行时增强”和“编译期类型”不是一回事。
也就是说：你在运行时加了属性，不代表编译器自动知道它存在。
这就是为什么示例里会看到“声明合并”。

## 第三阶段重点说明

如果你已经完成第二阶段，第三阶段建议重点理解“类型系统如何像编程语言一样被组合和重用”。

### 1. `keyof` 和 `T[K]` 为什么这么重要？

因为它们是“把对象类型拆开再重新组装”的基础。
你后面看到的大多数高级泛型，几乎都离不开这两个能力。

### 2. conditional types 难点在哪？

难点通常不在语法本身，而在你要不要让它对联合类型“分发”。
一旦理解这个点，很多复杂类型就能读懂了。

### 3. `infer` 应该怎么理解？

可以把它理解成“在条件类型里声明一个临时类型变量，然后把内部结构中的某一部分提取出来”。
比如：从数组里拿元素类型，从 Promise 里拿 resolve 类型，从函数里拿返回值类型。

### 4. 工具类型为什么值得背下来？

因为它们在真实项目里出现频率极高。
你熟悉 `Partial`、`Pick`、`Omit`、`Record`、`Exclude`、`Extract`、`NonNullable` 之后，看很多业务代码会轻松很多。

### 5. 为什么最后要做一个泛型实战？

因为高级类型如果只停留在“语法演示”，很容易学完就忘。
而像 `TypedEventBus` 这样的例子，会把类型系统和 API 设计联系起来，更接近真实开发。

## 第四阶段重点说明

第四阶段的核心目标不是再增加新的 TS 语法，而是把前面学到的内容放进更真实的工程环境里。

### 1. 为什么要保留 CLI，又新增 Vite？

因为 CLI 很适合按章节顺序运行、观察控制台输出；
而 Vite 更适合做浏览器预览、页面交互和工程化开发体验。
两者并存，可以同时覆盖“学习效率”和“工程认知”。

### 2. 为什么测试要换成 Vitest？

因为它更贴近现代前端 / TypeScript 工程里的标准测试方式。
学习时尽早接触标准测试框架，会比长期停留在自定义脚本更有迁移价值。

### 3. ESLint 和 Prettier 分别负责什么？

- **ESLint**：更偏向代码质量、潜在问题、风格约束
- **Prettier**：更偏向统一格式，不让团队在缩进和标点上浪费时间

### 4. `npm run check` 为什么重要？

因为它把“类型检查 + Lint + 测试”串起来了。
在真实项目里，这种聚合命令很常见，也是提交代码前最值得先跑的一步。

### 5. 浏览器页面学什么？

不是为了做一个复杂前端，而是帮助你理解：

- 一个 TS 项目如何增加 Web 入口
- 一份学习代码如何同时服务 CLI 和 Browser
- 工具链接入后，开发体验会发生什么变化

## 这个工程适合什么阶段？

- 你已经会一点 JavaScript，准备开始系统学 TS
- 你刚装好 Node，想先跑通一个最小 TS 项目
- 你希望有一个可以随时改动、快速验证的 TS 练习场

如果后面你愿意，我还可以继续把这个工程扩展成：

- **第五阶段**：接入 React / Vue 版本的组件化学习页面
- **第六阶段**：加入 CI、GitHub Actions、发布预览与更完整的工程实践




