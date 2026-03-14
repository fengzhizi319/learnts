import { printResult, printSection } from './utils/lesson'

// 这一章聚焦“工具类型（utility types）”。
// TypeScript 内置了很多非常高频的工具类型，
// 例如 Partial / Required / Readonly / Pick / Omit / Record / Exclude / Extract / NonNullable。
// 你越早熟悉它们，就越容易看懂真实项目代码。

export interface CourseDraft {
  id: number
  title: string
  description?: string | null
  published: boolean
  tags: string[]
}

// 内置工具类型示例
export type DraftPatch = Partial<CourseDraft>
export type CompleteCourse = Required<CourseDraft>
export type CoursePreview = Pick<CourseDraft, 'id' | 'title'>
export type CourseWithoutTags = Omit<CourseDraft, 'tags'>
export type CourseRecord = Record<string, CoursePreview>
export type NullableText = string | null | undefined
export type StrictText = NonNullable<NullableText>
export type VisibleStatus = Exclude<'draft' | 'published' | 'archived', 'archived'>
export type OnlyPublishedLike = Extract<'draft' | 'published' | 'archived', 'published' | 'online'>

// 自定义工具类型：把所有字段变成可写。
export type Mutable<T> = {
  -readonly [K in keyof T]: T[K]
}

// 自定义工具类型：移除所有可空值。
export type NonNullableFields<T> = {
  [K in keyof T]-?: NonNullable<T[K]>
}

// 键重映射 + 过滤：
// 只提取出值为 string 的字段，并且给 key 加上 `text_` 前缀。
export type StringFieldAliases<T> = {
  [K in keyof T as T[K] extends string ? `text_${string & K}` : never]: T[K]
}

export function applyCoursePatch(course: CourseDraft, patch: DraftPatch): CourseDraft {
  return {
    ...course,
    ...patch
  }
}

export function removeNullableFields(course: CourseDraft): NonNullableFields<CourseDraft> {
  return {
    id: course.id,
    title: course.title,
    description: course.description ?? '暂无描述',
    published: course.published,
    tags: course.tags
  }
}

export function createStringFieldAliases(course: NonNullableFields<CourseDraft>): StringFieldAliases<NonNullableFields<CourseDraft>> {
  return {
    text_title: course.title,
    text_description: course.description
  }
}

export function runUtilityTypesLesson(): void {
  printSection('13 高级类型：内置 utility types、自定义工具类型、键过滤与重映射')

  const draft: CourseDraft = {
    id: 501,
    title: 'Utility Types',
    description: null,
    published: false,
    tags: ['ts', 'utility']
  }

  const patch: DraftPatch = {
    published: true,
    description: '内置工具类型是高频能力'
  }

  const preview: CoursePreview = {
    id: draft.id,
    title: draft.title
  }

  const record: CourseRecord = {
    utility: preview
  }

  const strictCourse = removeNullableFields(applyCoursePatch(draft, patch))
  const aliases = createStringFieldAliases(strictCourse)
  const visibleStatus: VisibleStatus = 'published'
  const onlyPublishedLike: OnlyPublishedLike = 'published'
  const strictText: StrictText = 'non-null text'

  printResult('Partial 用于 patch', patch)
  printResult('Pick 生成 preview', preview)
  printResult('Record 生成键值表', record)
  printResult('NonNullableFields 移除可空字段', strictCourse)
  printResult('键过滤 + 重映射生成别名字段', aliases)
  printResult('Exclude 的结果示例', visibleStatus)
  printResult('Extract 的结果示例', onlyPublishedLike)
  printResult('NonNullable 的结果示例', strictText)
}


