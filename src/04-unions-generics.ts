import { printResult, printSection } from './utils/lesson'

export type Circle = {
  kind: 'circle'
  radius: number
}

export type Rectangle = {
  kind: 'rectangle'
  width: number
  height: number
}

export type Shape = Circle | Rectangle

export interface Identifiable {
  id: string | number
}

export interface Course {
  id: number
  title: string
  summary: string
  completed: boolean
}

export type CourseDraft = Partial<Course>
export type CoursePreview = Pick<Course, 'id' | 'title'>
export type CourseWithoutSummary = Omit<Course, 'summary'>

export function getArea(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2
    case 'rectangle':
      return shape.width * shape.height
    default: {
      const exhaustiveCheck: never = shape
      return exhaustiveCheck
    }
  }
}

export function wrapInArray<T>(value: T): T[] {
  return [value]
}

export function mergeObjects<T extends object, U extends object>(first: T, second: U): T & U {
  return { ...first, ...second }
}

export function extractId<T extends Identifiable>(value: T): string {
  return String(value.id)
}

export function runUnionsAndGenericsLesson(): void {
  printSection('04 联合类型与泛型：缩窄、可辨识联合、Partial / Pick / Omit、泛型约束')

  const draft: CourseDraft = {
    title: '泛型与联合类型'
  }

  const preview: CoursePreview = {
    id: 100,
    title: 'TypeScript 课程预览'
  }

  const compactCourse: CourseWithoutSummary = {
    id: 101,
    title: '实战课程',
    completed: false
  }

  printResult('圆面积', getArea({ kind: 'circle', radius: 3 }))
  printResult('矩形面积', getArea({ kind: 'rectangle', width: 4, height: 5 }))
  printResult('泛型数组包装', wrapInArray(preview))
  printResult('泛型对象合并', mergeObjects(draft, compactCourse))
  printResult('泛型约束提取 id', extractId(preview))
}

