# TypeScript 学习测试工程 · Phase 02

这是这个项目的**第二阶段真实快照分支**，在第一阶段基础入门的基础上，继续加入进阶主题。

## 第二阶段覆盖内容

### 第一阶段基础内容

1. **基础类型**：`string`、`number`、`boolean`、数组、元组、枚举、`unknown`
2. **函数**：参数类型、默认参数、可选参数、剩余参数、函数类型、重载
3. **对象类型**：`interface`、`type`、`readonly`、可选属性、交叉类型
4. **联合类型与泛型**：联合类型、泛型函数、`Partial` / `Pick` / `Omit`
5. **类与模块**：`class`、`extends`、`implements`、访问修饰符、getter、static
6. **异步**：`Promise`、`async/await`

### 第二阶段进阶主题

7. **类型守卫进阶**：`typeof`、`in`、`instanceof`、自定义类型守卫、断言函数、`never`
8. **命名空间**：`namespace`、嵌套 namespace、与 ES Module 的区别
9. **声明文件**：`.d.ts`、`declare`、全局类型、类型查询 `typeof`
10. **装饰器**：类装饰器、方法装饰器、装饰器工厂、声明合并
11. **Sandbox**：自由实验区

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
│  ├─ 07-advanced-type-guards.ts
│  ├─ 08-namespaces.ts
│  ├─ 09-declaration-files.ts
│  ├─ 10-decorators.ts
│  ├─ sandbox.ts
│  ├─ lib/
│  │  └─ calculator.ts
│  ├─ types/
│  │  └─ learning-resources.d.ts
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

1. `src/01-primitives.ts` -> `src/06-async.ts`
2. `src/07-advanced-type-guards.ts`
3. `src/08-namespaces.ts`
4. `src/09-declaration-files.ts`
5. `src/10-decorators.ts`
6. `src/sandbox.ts`

## 说明

这个分支是真正的第二阶段快照：
只包含第一阶段和第二阶段，不包含第三阶段高级类型与第四阶段工程化工具链。
