import { printResult, printSection } from './utils/lesson'

// 这一章聚焦“类型守卫进阶”。
// 你会发现，TypeScript 真正强大的地方，不只是“给变量写类型”，
// 更重要的是：在运行时判断之后，编译器能不能跟着一起“变聪明”。

// 先准备几种不同结构的数据，后面会用来演示缩窄（narrowing）。
export type ApiError = {
  type: 'error'
  message: string
  code: number
}

export type ApiSuccess = {
  type: 'success'
  data: {
    id: number
    title: string
  }
}

export type ApiResponse = ApiError | ApiSuccess

// 这里故意使用 class，目的是后面演示 instanceof。
export class EmailNotification {
  constructor(
    public to: string,
    public subject: string
  ) {}
}

export class SmsNotification {
  constructor(
    public phone: string,
    public content: string
  ) {}
}

export type Notification = EmailNotification | SmsNotification

// 这是一个“结构化对象联合类型”，适合用 in 关键字做缩窄。
export type Cat = {
  kind: 'cat'
  name: string
  meow(): string
}

export type Dog = {
  kind: 'dog'
  name: string
  bark(): string
}

export type Pet = Cat | Dog

// 自定义类型守卫函数：
// 返回值写成 `value is Xxx`，就能告诉编译器：
// 如果函数返回 true，那么 value 的真实类型就是 Xxx。
export function isApiSuccess(response: ApiResponse): response is ApiSuccess {
  return response.type === 'success'
}

// `in` 关键字适合区分“某个字段是否存在”。
export function describePet(pet: Pet): string {
  if ('meow' in pet) {
    return `${pet.name} 会发出声音：${pet.meow()}`
  }

  return `${pet.name} 会发出声音：${pet.bark()}`
}

// `instanceof` 适合判断 class 的实例。
export function sendNotification(notification: Notification): string {
  if (notification instanceof EmailNotification) {
    return `发送邮件给 ${notification.to}，主题：${notification.subject}`
  }

  return `发送短信到 ${notification.phone}，内容：${notification.content}`
}

// 断言函数和普通布尔函数的区别在于：
// 它在“成功返回”之后，能直接让外部变量的类型被收窄。
export function assertHasId(value: unknown): asserts value is { id: string | number } {
  if (typeof value !== 'object' || value === null || !('id' in value)) {
    throw new Error('当前值不包含合法的 id 字段')
  }
}

// never 穷尽检查：
// 当联合类型新增成员，但 switch 没有覆盖时，编译器会在这里报错。
export function formatApiResponse(response: ApiResponse): string {
  switch (response.type) {
    case 'success':
      return `请求成功，标题：${response.data.title}`
    case 'error':
      return `请求失败，错误码：${response.code}，信息：${response.message}`
    default: {
      const exhaustiveCheck: never = response
      return exhaustiveCheck
    }
  }
}

export function pickDisplayValue(value: string | number | Date): string {
  // typeof 常用于处理原始类型。
  if (typeof value === 'string') {
    return value.trim().toUpperCase()
  }

  if (typeof value === 'number') {
    return value.toFixed(2)
  }

  // 走到这里时，只剩下 Date。
  return value.toISOString()
}

export function readIdFromUnknown(value: unknown): string {
  // 先断言，再安全读取。
  assertHasId(value)
  return String(value.id)
}

export function runAdvancedTypeGuardsLesson(): void {
  printSection('07 类型守卫进阶：typeof / in / instanceof / 自定义守卫 / asserts / never')

  const successResponse: ApiResponse = {
    type: 'success',
    data: {
      id: 301,
      title: '类型守卫深入理解'
    }
  }

  const errorResponse: ApiResponse = {
    type: 'error',
    message: '服务器超时',
    code: 504
  }

  const cat: Cat = {
    kind: 'cat',
    name: 'Mimi',
    meow: () => '喵喵'
  }

  const email = new EmailNotification('student@example.com', '欢迎进入第二阶段')

  // 这里展示“自定义类型守卫”如何影响 if 分支内的类型。
  if (isApiSuccess(successResponse)) {
    printResult('自定义守卫 -> success.data.title', successResponse.data.title)
  }

  printResult('typeof 缩窄', pickDisplayValue(' advanced ts '))
  printResult('in 缩窄', describePet(cat))
  printResult('instanceof 缩窄', sendNotification(email))
  printResult('asserts 断言函数', readIdFromUnknown({ id: 'resource-7', name: '类型守卫' }))
  printResult('never 穷尽检查 - success', formatApiResponse(successResponse))
  printResult('never 穷尽检查 - error', formatApiResponse(errorResponse))
}

