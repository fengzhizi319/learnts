# TypeScript 学习测试工程 · Phase 01

这是这个项目的**第一阶段真实快照分支**，只保留最基础、最适合从零开始的 TypeScript 学习内容。

## 第一阶段覆盖内容

1. **基础类型**：`string`、`number`、`boolean`、数组、元组、枚举、`unknown`
2. **函数**：参数类型、默认参数、可选参数、剩余参数、函数类型、重载
3. **对象类型**：`interface`、`type`、`readonly`、可选属性、交叉类型
4. **联合类型与泛型**：联合类型、泛型函数、`Partial` / `Pick` / `Omit`
5. **类与模块**：`class`、`extends`、`implements`、访问修饰符、getter、static
6. **异步**：`Promise`、`async/await`
7. **Sandbox**：自由实验区

## 目录结构

```text
learnts/
├─ index.js
├─ package.json
├─ tsconfig.json
├─ README.md
├─ src/
│  ├─ index.ts
│  ├─ 01-primitives.ts
│  ├─ 02-functions.ts
│  ├─ 03-objects.ts
│  ├─ 04-unions-generics.ts
│  ├─ 05-classes.ts
│  ├─ 06-async.ts
│  ├─ sandbox.ts
│  ├─ lib/
│  │  └─ calculator.ts
│  └─ utils/
│     └─ lesson.ts
├─ exercises/
│  ├─ index.ts
│  └─ README.md
└─ tests/
   └─ run-tests.ts
```

## 常用命令

```bash
npm install
npm run dev
npm run exercise
npm run typecheck
npm test
npm run build
npm run start
```

## 推荐学习顺序

按下面顺序读：

1. `src/01-primitives.ts`
2. `src/02-functions.ts`
3. `src/03-objects.ts`
4. `src/04-unions-generics.ts`
5. `src/05-classes.ts`
6. `src/06-async.ts`
7. `src/sandbox.ts`

## 说明

这个分支是后续第二、三、四阶段继续扩展之前的“基础入门版”快照。
如果你只想从最小范围开始学 TypeScript，这个分支最合适。
