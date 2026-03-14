import { printResult, printSection } from './utils/lesson'

export interface Book {
  readonly id: string
  title: string
  author: string
  tags?: string[]
}

export type InventoryItem = Book & {
  stock: number
  location?: string
}

export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string }

export function createBookLabel(item: InventoryItem): string {
  const location = item.location ?? '未上架'
  const tags = item.tags?.join(', ') ?? '无标签'
  return `${item.title} - ${item.author} | 库存:${item.stock} | 位置:${location} | 标签:${tags}`
}

export function toSuccessResponse<T>(data: T): ApiResponse<T> {
  return {
    success: true,
    data
  }
}

export function runObjectsLesson(): void {
  printSection('03 对象：interface、type、readonly、optional、交叉类型、泛型响应体')

  const tsBook: InventoryItem = {
    id: 'b-01',
    title: 'TypeScript Handbook',
    author: 'Microsoft',
    stock: 6,
    location: 'A-2',
    tags: ['official', 'reference']
  }

  const cleanCodeBook: InventoryItem = {
    id: 'b-02',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    stock: 2
  }

  const shelf: Record<string, InventoryItem> = {
    ts: tsBook,
    cleanCode: cleanCodeBook
  }

  printResult('图书标签', createBookLabel(tsBook))
  printResult('可选属性 + 空值合并', createBookLabel(cleanCodeBook))
  printResult('泛型响应体', toSuccessResponse(Object.values(shelf)))
}


