import { printResult, printSection } from './utils/lesson'

// 这一章的重点是：
// “类型也能写 if/else 吗？”
// 答案是可以，这就是 conditional types（条件类型）。
// 它的基本形式：
// T extends U ? X : Y

// 如果 T 是数组，就取出数组元素类型；否则直接返回 T 自己。
export type Flatten<T> = T extends Array<infer Item> ? Item : T

// 从 Promise 里提取最终 resolve 的值类型。
export type UnwrapPromise<T> = T extends Promise<infer Value> ? Value : T

// 从函数类型里提取返回值类型。
export type FunctionReturn<T> = T extends (...args: never[]) => infer Result ? Result : never

// 从函数类型里提取第一个参数类型。
export type FirstArgument<T> = T extends (first: infer Arg, ...rest: never[]) => unknown ? Arg : never

// 条件类型还可以根据类型做“标签化”。
export type TypeLabel<T> =
  T extends string ? 'string-type'
  : T extends number ? 'number-type'
  : T extends boolean ? 'boolean-type'
  : 'other-type'

// 分发式条件类型（distributive conditional types）是一个非常重要的特性。
// 当 T 是联合类型时，下面这个类型会“对联合的每个成员分别计算”。
export type ToArray<T> = T extends unknown ? T[] : never

// 例如：
// ToArray<string | number>
// 会得到：string[] | number[]

// 有时候我们不想让它分发，就把 T 包在元组里。
export type ToArrayWithoutDistribution<T> = [T] extends [unknown] ? T[] : never

// 小工具：把函数变成“描述字符串”。
export function describeFunction<T extends (...args: any[]) => any>(fn: T): string {
  return `函数名: ${fn.name || 'anonymous'}`
}

export async function fetchAdvancedTitle(): Promise<string> {
  return 'conditional + infer'
}

export function sumPair(left: number, right: number): number {
  return left + right
}

export function runConditionalAndInferLesson(): void {
  printSection('12 高级类型：conditional types、分发行为、infer 提取')

  // 这些值在运行时很普通，但它们对应的类型非常有教学意义。
  const flattenedNumber: Flatten<number[]> = 123
  const flattenedText: Flatten<string> = 'plain-text'
  const asyncTitlePreview: UnwrapPromise<ReturnType<typeof fetchAdvancedTitle>> = 'conditional + infer'
  const returnValue: FunctionReturn<typeof sumPair> = 30
  const firstArg: FirstArgument<typeof sumPair> = 10

  // 这里主要是为了“展示类型结果”，所以把它们映射成容易观察的运行时输出。
  const distributedDescription: Array<TypeLabel<string> | TypeLabel<number> | TypeLabel<Date>> = [
    'string-type',
    'number-type',
    'other-type'
  ]

  const distributedArrayExample: ToArray<string | number> = Math.random() > -1 ? ['ts'] : [1]
  const nonDistributedArrayExample: ToArrayWithoutDistribution<string | number> = ['ts', 1]

  printResult('Flatten<number[]> 的运行时示例', flattenedNumber)
  printResult('Flatten<string> 的运行时示例', flattenedText)
  printResult('UnwrapPromise<Promise<string>> 的运行时示例', asyncTitlePreview)
  printResult('infer 提取函数返回值类型后的值', returnValue)
  printResult('infer 提取首个参数类型后的值', firstArg)
  printResult('条件类型给不同类型打标签', distributedDescription)
  printResult('分发式条件类型结果示例', distributedArrayExample)
  printResult('关闭分发后的结果示例', nonDistributedArrayExample)
  printResult('普通函数与高级类型可配合使用', describeFunction(sumPair))
}

