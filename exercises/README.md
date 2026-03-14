# 第二阶段练习说明

这一份说明对应第二阶段进阶主题：

- `src/07-advanced-type-guards.ts`
- `src/08-namespaces.ts`
- `src/09-declaration-files.ts`
- `src/10-decorators.ts`

## 推荐练习顺序

```bash
npm run dev
npm run exercise
npm run typecheck
npm test
```

## 各章练习重点

### 07 类型守卫进阶

- `typeof`
- `in`
- `instanceof`
- `value is Xxx`
- `asserts value is Xxx`
- `never` 穷尽检查

### 08 命名空间

- `namespace` 的写法
- 嵌套 namespace
- 为什么现代项目更常用 `import/export`
- 为什么你依然需要看得懂 namespace

### 09 声明文件

- `.d.ts` 文件不会生成运行时代码
- `declare` 的用途
- 全局类型声明怎么被普通 `.ts` 文件消费
- `typeof` 在类型层面的用法

### 10 装饰器

- 类装饰器
- 方法装饰器
- 装饰器工厂
- 运行时增强 与 编译期类型 的区别
- 为什么有时需要“声明合并”补充类型信息
