# 第二阶段 / 第三阶段练习说明

这一份说明对应第二阶段进阶主题 + 第三阶段高级类型主题：

- `src/07-advanced-type-guards.ts`
- `src/08-namespaces.ts`
- `src/09-declaration-files.ts`
- `src/10-decorators.ts`
- `src/11-keyof-mapped-types.ts`
- `src/12-conditional-infer.ts`
- `src/13-utility-types.ts`
- `src/14-advanced-generics-practice.ts`

## 推荐练习顺序

1. 先读代码里的注释，再运行：

```bash
npm run dev
```

2. 再查看练习清单：

```bash
npm run exercise
```

3. 每次改动后都执行：

```bash
npm run typecheck
npm test
```

## 各章练习重点

### 07 类型守卫进阶

重点理解：

- `typeof`
- `in`
- `instanceof`
- `value is Xxx`
- `asserts value is Xxx`
- `never` 穷尽检查

### 08 命名空间

重点理解：

- `namespace` 的写法
- 嵌套 namespace
- 为什么现代项目更常用 `import/export`
- 为什么你依然需要看得懂 namespace

### 09 声明文件

重点理解：

- `.d.ts` 文件不会生成运行时代码
- `declare` 的用途
- 全局类型声明怎么被普通 `.ts` 文件消费
- `typeof` 在类型层面的用法

### 10 装饰器

重点理解：

- 类装饰器
- 方法装饰器
- 装饰器工厂
- 运行时增强 与 编译期类型 的区别
- 为什么有时需要“声明合并”补充类型信息

### 11 keyof 与 mapped types

重点理解：

- `keyof`
- 索引访问类型 `T[K]`
- mapped types 的基本写法
- 键重映射 `as`
- `Capitalize` 这类内置字符串工具类型的配合用法

### 12 conditional types 与 infer

重点理解：

- `T extends U ? X : Y`
- 条件类型为什么像“类型层的 if/else”
- 联合类型上的分发行为
- `infer` 如何提取数组元素、Promise 值、函数返回值、函数参数

### 13 utility types

重点理解：

- `Partial`
- `Required`
- `Readonly`
- `Pick`
- `Omit`
- `Record`
- `Exclude`
- `Extract`
- `NonNullable`
- 如何自己写一个工具类型

### 14 高级泛型实战

重点理解：

- 如何把“事件名”和“payload 类型”绑定在一起
- `keyof` + 泛型约束如何让 API 更安全
- mapped types 如何描述 handler 存储结构
- 为什么高级类型最终要回到“真实可用的接口设计”上


