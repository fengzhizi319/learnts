import { printResult, printSection } from './utils/lesson'

// 装饰器是“给类或类成员加一层增强逻辑”的语法。
// 它常用于：日志、权限、缓存、元数据、表单/ORM/依赖注入框架。
// 这一章使用最小示例，避免引入额外依赖，便于理解原理。

// 为了让示例更清晰，先定义一个带构造函数签名的类型。
type Constructor<T = object> = new (...args: any[]) => T

// 类装饰器工厂：
// 它本身先接收配置参数，返回真正的装饰器函数。
export function attachCategory(category: string) {
  return function (target: Constructor): void {
    // 注意：装饰器运行在“类定义阶段”，不是实例创建时。
    // 这里把 category 挂到原型上，这样每个实例都能访问到它。
    Object.defineProperty(target.prototype, 'category', {
      value: category,
      enumerable: true,
      configurable: false,
      writable: false
    })
  }
}

// 方法装饰器工厂：
// 用来包裹原方法，在执行前后输出日志。
export function logExecution(label: string) {
  return function <T extends (...args: never[]) => unknown>(
    _target: object,
    propertyKey: string,
    descriptor: TypedPropertyDescriptor<T>
  ): void {
    const originalMethod = descriptor.value

    if (!originalMethod) {
      return
    }

    descriptor.value = function (this: unknown, ...args: Parameters<T>): ReturnType<T> {
      const result = originalMethod.apply(this, args) as ReturnType<T>
      console.log(`[decorator:${label}] method=${propertyKey} args=${JSON.stringify(args)} result=${JSON.stringify(result)}`)
      return result
    } as T
  }
}

// 使用类装饰器之后，运行时实例会拥有 `category` 属性。
// 但 TypeScript 不会自动推断出这个新增属性，
// 所以我们用接口合并（declaration merging）告诉编译器它的存在。
@attachCategory('phase-2-decorator-demo')
export class DecoratedLesson {
  constructor(public readonly title: string) {}

  @logExecution('score-calculation')
  calculateScore(base: number, bonus: number): number {
    return base + bonus
  }

  @logExecution('summary-creation')
  createSummary(prefix: string): string {
    return `${prefix}${this.title}`
  }
}

// 这里使用同名接口进行“声明合并”，补充装饰器动态添加的实例属性。
export interface DecoratedLesson {
  category: string
}

// 再准备一个装饰器：把实例对象冻结，避免运行时随意新增字段。
export function freezeInstance<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    constructor(...args: any[]) {
      super(...args)
      Object.seal(this)
    }
  }
}

@freezeInstance
export class SafeConfig {
  constructor(
    public readonly name: string,
    public readonly enabled: boolean
  ) {}
}

export function runDecoratorsLesson(): void {
  printSection('10 装饰器：类装饰器、方法装饰器、装饰器工厂、声明合并')

  const lesson = new DecoratedLesson('装饰器基础')
  const score = lesson.calculateScore(90, 8)
  const summary = lesson.createSummary('当前课程：')

  const safeConfig = new SafeConfig('decorator-mode', true)

  printResult('类装饰器追加的 category', lesson.category)
  printResult('方法装饰器包装后的分数', score)
  printResult('方法装饰器包装后的摘要', summary)
  printResult('freeze 装饰器后的配置名称', safeConfig.name)
  printResult('freeze 装饰器后的配置状态', safeConfig.enabled)
  printResult('freeze 装饰器后的对象是否 sealed', Object.isSealed(safeConfig))
}



