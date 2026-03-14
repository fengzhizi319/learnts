import { printResult, printSection } from './utils/lesson'

export type TodoStatus = 'todo' | 'doing' | 'done'

interface TodoItem {
  id: number
  title: string
  status: TodoStatus
}

export function runSandboxDemo(): void {
  printSection('15 Sandbox：自由修改这里，观察 TypeScript 类型提示')

  const todoList: TodoItem[] = [
    { id: 1, title: '阅读 01-primitives.ts', status: 'done' },
    { id: 2, title: '尝试修改联合类型', status: 'doing' }
  ]

  const finishedCount = todoList.filter((item) => item.status === 'done').length

  printResult('sandbox 数据', todoList)
  printResult('已完成数量', finishedCount)
}


