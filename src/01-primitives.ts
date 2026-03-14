import { printResult, printSection } from './utils/lesson'

export enum Direction {
  Up = 'UP',
  Down = 'DOWN',
  Left = 'LEFT',
  Right = 'RIGHT'
}

export type Role = 'admin' | 'editor' | 'guest'

export interface BasicProfile {
  id: number
  name: string
  role: Role
  isActive: boolean
  skills: readonly string[]
  location?: string
}

export function createProfileSummary(profile: BasicProfile): string {
  const location = profile.location ?? '未知城市'
  return `${profile.name}（${profile.role}）- ${profile.skills.join(' / ')} - ${location}`
}

export function parseApiValue(value: unknown): string {
  if (typeof value === 'string') {
    return value.toUpperCase()
  }

  if (typeof value === 'number') {
    return value.toFixed(2)
  }

  return '暂不支持的类型'
}

export function getStarterValues() {
  const tuple: [string, number] = ['TypeScript', 7]
  const tags: string[] = ['types', 'functions', 'classes']

  return {
    courseName: 'TypeScript 入门训练营',
    completedLessons: 7,
    isFun: true,
    tuple,
    tags,
    direction: Direction.Right
  }
}

export function runPrimitivesLesson(): void {
  printSection('01 基础类型：string / number / boolean / array / tuple / enum / unknown')

  const starter = getStarterValues()
  const profile: BasicProfile = {
    id: 1,
    name: '小李',
    role: 'editor',
    isActive: true,
    skills: ['JavaScript', 'TypeScript'],
    location: '上海'
  }

  printResult('课程信息', starter)
  printResult('用户摘要', createProfileSummary(profile))
  printResult('unknown 缩窄后处理字符串', parseApiValue('typescript'))
  printResult('unknown 缩窄后处理数字', parseApiValue(3.14159))
}

