import { createProfileSummary, parseApiValue } from '../src/01-primitives'
import { buildGreeting, formatValue, sumAll } from '../src/02-functions'
import { createBookLabel, toSuccessResponse } from '../src/03-objects'
import { extractId, getArea, mergeObjects, wrapInArray } from '../src/04-unions-generics'
import { Student } from '../src/05-classes'
import { add, multiply } from '../src/lib/calculator'
import { fakeFetchCourse, loadCourseTitle } from '../src/06-async'
import {
  EmailNotification,
  formatApiResponse,
  isApiSuccess,
  pickDisplayValue,
  readIdFromUnknown,
  sendNotification
} from '../src/07-advanced-type-guards'
import { LearningToolkit, ScoreBoard } from '../src/08-namespaces'
import {
  createResourceCard,
  createRuntimeConfig,
  groupResourcesByDifficulty
} from '../src/09-declaration-files'
import { DecoratedLesson, SafeConfig } from '../src/10-decorators'
import {
  createGetterMap,
  getProperty,
  updateSetting
} from '../src/11-keyof-mapped-types'
import {
  describeFunction,
  fetchAdvancedTitle,
  sumPair
} from '../src/12-conditional-infer'
import {
  applyCoursePatch,
  createStringFieldAliases,
  removeNullableFields
} from '../src/13-utility-types'
import {
  createEventLog,
  TypedEventBus,
  type LearningEventMap
} from '../src/14-advanced-generics-practice'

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

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message)
  }
}

function assertThrows(action: () => void, matcher: RegExp, message: string): void {
  try {
    action()
  } catch (error) {
    const text = error instanceof Error ? error.message : String(error)

    if (matcher.test(text)) {
      return
    }

    throw new Error(`${message}\npattern: ${matcher.toString()}\nactual: ${text}`)
  }

  throw new Error(`${message}\nexpected function to throw, but it completed successfully`)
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

  const successResponse = {
    type: 'success' as const,
    data: {
      id: 1,
      title: 'advanced lesson'
    }
  }

  assert(isApiSuccess(successResponse), 'isApiSuccess 应识别成功响应')
  assertEqual(formatApiResponse(successResponse), '请求成功，标题：advanced lesson', 'formatApiResponse 应格式化成功响应')
  assertEqual(pickDisplayValue(2.5), '2.50', 'pickDisplayValue 应处理 number')
  assertMatch(sendNotification(new EmailNotification('hello@example.com', 'Hi')), /发送邮件给 hello@example.com/, 'sendNotification 应处理 EmailNotification')
  assertEqual(readIdFromUnknown({ id: 'phase-2' }), 'phase-2', 'readIdFromUnknown 应读取 id')
  assertThrows(() => readIdFromUnknown({ name: 'missing id' }), /id 字段/, 'readIdFromUnknown 在缺少 id 时应抛错')

  const note = LearningToolkit.createNote('namespace', '用于组织历史代码')
  assertEqual(LearningToolkit.formatNote(note), 'namespace：用于组织历史代码', 'LearningToolkit.formatNote 应格式化笔记')
  assert(LearningToolkit.Validators.containsKeyword('TypeScript Namespace', 'script'), 'containsKeyword 应支持忽略大小写匹配')
  assertEqual(ScoreBoard.evaluate(91), 'A', 'ScoreBoard.evaluate 应返回正确等级')

  const resources: LearningResources.Resource[] = [
    {
      id: 'r-1',
      title: 'TS Handbook',
      difficulty: 'beginner',
      tags: ['docs']
    },
    {
      id: 'r-2',
      title: 'Decorator Deep Dive',
      difficulty: 'advanced',
      tags: ['decorator']
    }
  ]

  assertEqual(createResourceCard(resources[0]!), '[beginner] TS Handbook (docs)', 'createResourceCard 应返回资源卡片')
  assertDeepEqual(createRuntimeConfig('phase-2'), { currentStage: 'phase-2', enableNotes: true }, 'createRuntimeConfig 应根据阶段生成配置')
  assertEqual(groupResourcesByDifficulty(resources).advanced.length, 1, 'groupResourcesByDifficulty 应正确分组')

  const decoratedLesson = new DecoratedLesson('Decorators')
  assertEqual(decoratedLesson.category, 'phase-2-decorator-demo', '类装饰器应追加 category')
  assertEqual(decoratedLesson.calculateScore(60, 5), 65, '方法装饰器不应改变原始计算结果')
  assertEqual(decoratedLesson.createSummary('课程：'), '课程：Decorators', '方法装饰器不应改变原始字符串结果')

  const safeConfig = new SafeConfig('feature', true)
  assert(Object.isSealed(safeConfig), 'freezeInstance 装饰器应 seal 实例')

  const settings = {
    theme: 'dark' as const,
    language: 'zh-CN' as const,
    fontSize: 16,
    notificationsEnabled: true
  }

  assertEqual(getProperty(settings, 'theme'), 'dark', 'getProperty 应根据 keyof 安全读取属性')
  assertEqual(updateSetting(settings, 'fontSize', 20).fontSize, 20, 'updateSetting 应绑定 key 与 value 类型')
  assertEqual(createGetterMap(settings).getLanguage(), 'zh-CN', 'createGetterMap 应创建正确 getter')

  assertEqual(describeFunction(sumPair), '函数名: sumPair', 'describeFunction 应返回函数名')
  assertEqual(await fetchAdvancedTitle(), 'conditional + infer', 'fetchAdvancedTitle 应返回异步标题')

  const patchedCourse = applyCoursePatch(
    {
      id: 9,
      title: 'Utility Types',
      description: null,
      published: false,
      tags: ['advanced']
    },
    {
      description: 'patched description',
      published: true
    }
  )

  const strictCourse = removeNullableFields(patchedCourse)
  assertEqual(strictCourse.description, 'patched description', 'removeNullableFields 应移除可空字段')
  assertDeepEqual(
    createStringFieldAliases(strictCourse),
    {
      text_title: 'Utility Types',
      text_description: 'patched description'
    },
    'createStringFieldAliases 应筛选并重映射字符串字段'
  )

  const eventBus = new TypedEventBus<LearningEventMap>()
  const eventLogs: string[] = []

  eventBus.on('login', (payload) => {
    eventLogs.push(createEventLog('login', payload))
  })

  eventBus.on('lessonCompleted', (payload) => {
    eventLogs.push(createEventLog('lessonCompleted', payload))
  })

  eventBus.emit('login', {
    userId: 'u-1',
    timestamp: 1741939200000
  })

  eventBus.emit('lessonCompleted', {
    lessonId: 14,
    score: 99
  })

  assertDeepEqual(eventBus.getRegisteredEvents(), ['login', 'lessonCompleted'], 'TypedEventBus 应记录已注册事件')
  assertMatch(eventLogs[0] ?? '', /event:login/, 'TypedEventBus 应产生日志 - login')
  assertMatch(eventLogs[1] ?? '', /event:lessonCompleted/, 'TypedEventBus 应产生日志 - lessonCompleted')

  console.log('所有 TypeScript 学习示例测试通过。')
}

main().catch((error: unknown) => {
  console.error('测试失败:', error)
  throw error
})




