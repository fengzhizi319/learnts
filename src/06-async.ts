import { printResult, printSection } from './utils/lesson'

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string }

export interface CourseDetail {
  id: number
  title: string
  durationHours: number
}

export async function fakeFetchCourse(courseId: number): Promise<CourseDetail> {
  await new Promise((resolve) => setTimeout(resolve, 10))

  return {
    id: courseId,
    title: 'TypeScript 进阶练习',
    durationHours: 12
  }
}

export async function loadCourseTitle(courseId: number): Promise<string> {
  const course = await fakeFetchCourse(courseId)
  return course.title
}

export async function runAsyncLesson(): Promise<void> {
  printSection('06 异步与 Promise：Promise、async/await、联合状态类型')

  const loadingState: AsyncState<CourseDetail> = { status: 'loading' }
  printResult('初始状态', loadingState)

  const course = await fakeFetchCourse(200)
  const successState: AsyncState<CourseDetail> = {
    status: 'success',
    data: course
  }

  printResult('请求结果', successState)
  printResult('课程标题', await loadCourseTitle(course.id))
}

