import { printResult, printSection } from './utils/lesson'

// 这一章用一个“强类型事件总线（Typed Event Bus）”来收尾第三阶段。
// 它会把前面学到的很多高级类型串起来：
// - keyof
// - 泛型约束
// - 索引访问类型 T[K]
// - mapped types
// - 条件类型（可选地扩展）
// 这个例子非常接近真实项目中的“事件系统”“消息中心”“前端埋点系统”。

// EventMap 的含义是：
// “每个事件名，对应什么 payload 结构”。
export interface LearningEventMap {
  login: {
    userId: string
    timestamp: number
  }
  lessonCompleted: {
    lessonId: number
    score: number
  }
  noteSaved: {
    noteId: string
    contentLength: number
  }
}

export type EventName<TEventMap extends object> = keyof TEventMap
export type EventPayload<
  TEventMap extends object,
  TEventName extends EventName<TEventMap>
> = TEventMap[TEventName]

export type EventHandler<
  TEventMap extends object,
  TEventName extends EventName<TEventMap>
> = (payload: EventPayload<TEventMap, TEventName>) => void

// 这个 mapped type 的意思是：
// 对 EventMap 里的每个事件名，都维护一个对应的处理函数数组。
// 因为一开始可能还没有监听器，所以数组本身是可选的。
export type HandlerStore<TEventMap extends object> = {
  [K in keyof TEventMap]?: Array<(payload: TEventMap[K]) => void>
}

export class TypedEventBus<TEventMap extends object> {
  private handlers: HandlerStore<TEventMap> = {}

  // on()：注册监听器
  // K 被约束为事件名，所以 handler 的 payload 会自动精确匹配这个事件。
  on<K extends EventName<TEventMap>>(eventName: K, handler: EventHandler<TEventMap, K>): void {
    const existingHandlers = this.handlers[eventName] ?? []
    existingHandlers.push(handler as (payload: TEventMap[K]) => void)
    this.handlers[eventName] = existingHandlers
  }

  // emit()：发送事件
  // 这里最关键的是第二个参数 payload，它的类型不是随便的 object，
  // 而是“跟 eventName 绑定”的精确类型。
  emit<K extends EventName<TEventMap>>(eventName: K, payload: EventPayload<TEventMap, K>): void {
    const handlers = this.handlers[eventName] ?? []

    for (const handler of handlers) {
      handler(payload)
    }
  }

  // 一个辅助方法：返回当前有哪些事件名被注册过监听器。
  getRegisteredEvents(): Array<EventName<TEventMap>> {
    return Object.keys(this.handlers) as Array<EventName<TEventMap>>
  }
}

// 再提供一个帮助函数，用来创建日志消息。
export function createEventLog<K extends EventName<LearningEventMap>>(
  eventName: K,
  payload: EventPayload<LearningEventMap, K>
): string {
  return `[event:${String(eventName)}] ${JSON.stringify(payload)}`
}

export function runAdvancedGenericsPracticeLesson(): void {
  printSection('14 高级泛型实战：Typed Event Bus、事件名到 payload 的类型绑定')

  const eventBus = new TypedEventBus<LearningEventMap>()
  const eventLogs: string[] = []

  eventBus.on('login', (payload) => {
    // 这里 payload 自动推断为：{ userId: string; timestamp: number }
    eventLogs.push(createEventLog('login', payload))
  })

  eventBus.on('lessonCompleted', (payload) => {
    // 这里 payload 自动推断为：{ lessonId: number; score: number }
    eventLogs.push(createEventLog('lessonCompleted', payload))
  })

  eventBus.on('noteSaved', (payload) => {
    eventLogs.push(createEventLog('noteSaved', payload))
  })

  eventBus.emit('login', {
    userId: 'u-1001',
    timestamp: 1741939200000
  })

  eventBus.emit('lessonCompleted', {
    lessonId: 14,
    score: 98
  })

  eventBus.emit('noteSaved', {
    noteId: 'note-9',
    contentLength: 256
  })

  printResult('已注册事件名', eventBus.getRegisteredEvents())
  printResult('事件日志', eventLogs)
}


