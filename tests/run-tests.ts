import { createProfileSummary, parseApiValue } from '../src/01-primitives'
import { buildGreeting, formatValue, sumAll } from '../src/02-functions'
import { createBookLabel, toSuccessResponse } from '../src/03-objects'
import { extractId, getArea, mergeObjects, wrapInArray } from '../src/04-unions-generics'
import { Student } from '../src/05-classes'
import { add, multiply } from '../src/lib/calculator'
import { fakeFetchCourse, loadCourseTitle } from '../src/06-async'

function assertEqual<T>(actual: T, expected: T, message: string): void {
  if (actual !== expected) {
    throw new Error(`${message}\nexpected: ${String(expected)}\nactual: ${String(actual)}`)
  }
}

function assertDeepEqual(actual: unknown, expected: unknown, message: string): void {
  const actualText = JSON.stringify(actual)
  const expectedText = JSON.stringify(expected)

  if (actualText !== expectedText) {
    throw new Error(`${message}\nexpected: ${expectedText}\nactual: ${actualText}`)
  }
}

function assertMatch(actual: string, matcher: RegExp, message: string): void {
  if (!matcher.test(actual)) {
    throw new Error(`${message}\npattern: ${matcher.toString()}\nactual: ${actual}`)
  }
}

async function main(): Promise<void> {
  assertEqual(
    createProfileSummary({
      id: 1,
      name: '测试用户',
      role: 'admin',
      isActive: true,
      skills: ['TS'],
      location: '北京'
    }),
    '测试用户（admin）- TS - 北京',
    'createProfileSummary 应返回正确摘要'
  )

  assertEqual(parseApiValue('ts'), 'TS', 'parseApiValue 应处理字符串')
  assertEqual(parseApiValue(2), '2.00', 'parseApiValue 应处理数字')
  assertEqual(buildGreeting('Charles'), '你好，同学 Charles', 'buildGreeting 默认参数应正确')
  assertEqual(sumAll(1, 2, 3, 4), 10, 'sumAll 应正确累加')
  assertEqual(formatValue(' hi '), '文本:hi', 'formatValue 应处理字符串重载')
  assertEqual(formatValue(9), '数字:9.0', 'formatValue 应处理数字重载')

  assertMatch(
    createBookLabel({
      id: 'b-01',
      title: 'TS',
      author: 'MS',
      stock: 1
    }),
    /库存:1/,
    'createBookLabel 应包含库存信息'
  )

  assertDeepEqual(
    toSuccessResponse({ ok: true }),
    {
      success: true,
      data: { ok: true }
    },
    'toSuccessResponse 应包装成功响应'
  )

  assertEqual(Math.round(getArea({ kind: 'circle', radius: 2 })), 13, 'getArea 应计算圆面积')
  assertEqual(getArea({ kind: 'rectangle', width: 3, height: 4 }), 12, 'getArea 应计算矩形面积')
  assertDeepEqual(wrapInArray('ts'), ['ts'], 'wrapInArray 应返回数组')
  assertDeepEqual(mergeObjects({ a: 1 }, { b: 2 }), { a: 1, b: 2 }, 'mergeObjects 应合并对象')
  assertEqual(extractId({ id: 99, title: 'lesson' }), '99', 'extractId 应提取 id')

  const student = new Student('Charles', 18, 'TypeScript')
  student.study(5)
  assertEqual(student.getRole(), 'student', 'Student.getRole 应返回 student')
  assertMatch(student.progress, /5 小时/, 'Student.progress 应反映学习时长')
  assertEqual(add([1, 2]), 3, 'add 应正确计算和')
  assertEqual(multiply([3, 4]), 12, 'multiply 应正确计算积')

  const course = await fakeFetchCourse(7)
  assertEqual(course.id, 7, 'fakeFetchCourse 应返回传入 id')
  assertEqual(await loadCourseTitle(8), 'TypeScript 进阶练习', 'loadCourseTitle 应返回课程标题')

  console.log('第一阶段所有 TypeScript 学习示例测试通过。')
}

main().catch((error: unknown) => {
  console.error('测试失败:', error)
  throw error
})
