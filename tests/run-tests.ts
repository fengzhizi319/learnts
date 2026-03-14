import { describe, expect, it } from 'vitest'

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

describe('TypeScript 学习工程', () => {
  it('第一阶段示例函数应正常工作', async () => {
    expect(
      createProfileSummary({
        id: 1,
        name: '测试用户',
        role: 'admin',
        isActive: true,
        skills: ['TS'],
        location: '北京'
      })
    ).toBe('测试用户（admin）- TS - 北京')

    expect(parseApiValue('ts')).toBe('TS')
    expect(parseApiValue(2)).toBe('2.00')
    expect(buildGreeting('Charles')).toBe('你好，同学 Charles')
    expect(sumAll(1, 2, 3, 4)).toBe(10)
    expect(formatValue(' hi ')).toBe('文本:hi')
    expect(formatValue(9)).toBe('数字:9.0')

    expect(
      createBookLabel({
        id: 'b-01',
        title: 'TS',
        author: 'MS',
        stock: 1
      })
    ).toMatch(/库存:1/)

    expect(toSuccessResponse({ ok: true })).toEqual({
      success: true,
      data: { ok: true }
    })

    expect(Math.round(getArea({ kind: 'circle', radius: 2 }))).toBe(13)
    expect(getArea({ kind: 'rectangle', width: 3, height: 4 })).toBe(12)
    expect(wrapInArray('ts')).toEqual(['ts'])
    expect(mergeObjects({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 })
    expect(extractId({ id: 99, title: 'lesson' })).toBe('99')

    const student = new Student('Charles', 18, 'TypeScript')
    student.study(5)

    expect(student.getRole()).toBe('student')
    expect(student.progress).toMatch(/5 小时/)
    expect(add([1, 2])).toBe(3)
    expect(multiply([3, 4])).toBe(12)

    const course = await fakeFetchCourse(7)
    expect(course.id).toBe(7)
    await expect(loadCourseTitle(8)).resolves.toBe('TypeScript 进阶练习')
  })

  it('第二阶段示例函数应正常工作', () => {
    const successResponse = {
      type: 'success' as const,
      data: {
        id: 1,
        title: 'advanced lesson'
      }
    }

    expect(isApiSuccess(successResponse)).toBe(true)
    expect(formatApiResponse(successResponse)).toBe('请求成功，标题：advanced lesson')
    expect(pickDisplayValue(2.5)).toBe('2.50')
    expect(sendNotification(new EmailNotification('hello@example.com', 'Hi'))).toMatch(/发送邮件给 hello@example.com/)
    expect(readIdFromUnknown({ id: 'phase-2' })).toBe('phase-2')
    expect(() => readIdFromUnknown({ name: 'missing id' })).toThrow(/id 字段/)

    const note = LearningToolkit.createNote('namespace', '用于组织历史代码')
    expect(LearningToolkit.formatNote(note)).toBe('namespace：用于组织历史代码')
    expect(LearningToolkit.Validators.containsKeyword('TypeScript Namespace', 'script')).toBe(true)
    expect(ScoreBoard.evaluate(91)).toBe('A')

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

    expect(createResourceCard(resources[0]!)).toBe('[beginner] TS Handbook (docs)')
    expect(createRuntimeConfig('phase-2')).toEqual({ currentStage: 'phase-2', enableNotes: true })
    expect(groupResourcesByDifficulty(resources).advanced.length).toBe(1)

    const decoratedLesson = new DecoratedLesson('Decorators')
    expect(decoratedLesson.category).toBe('phase-2-decorator-demo')
    expect(decoratedLesson.calculateScore(60, 5)).toBe(65)
    expect(decoratedLesson.createSummary('课程：')).toBe('课程：Decorators')

    const safeConfig = new SafeConfig('feature', true)
    expect(Object.isSealed(safeConfig)).toBe(true)
  })

  it('第三阶段示例函数应正常工作', async () => {
    const settings = {
      theme: 'dark' as const,
      language: 'zh-CN' as const,
      fontSize: 16,
      notificationsEnabled: true
    }

    expect(getProperty(settings, 'theme')).toBe('dark')
    expect(updateSetting(settings, 'fontSize', 20).fontSize).toBe(20)
    expect(createGetterMap(settings).getLanguage()).toBe('zh-CN')

    expect(describeFunction(sumPair)).toBe('函数名: sumPair')
    await expect(fetchAdvancedTitle()).resolves.toBe('conditional + infer')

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
    expect(strictCourse.description).toBe('patched description')
    expect(createStringFieldAliases(strictCourse)).toEqual({
      text_title: 'Utility Types',
      text_description: 'patched description'
    })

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

    expect(eventBus.getRegisteredEvents()).toEqual(['login', 'lessonCompleted'])
    expect(eventLogs[0] ?? '').toMatch(/event:login/)
    expect(eventLogs[1] ?? '').toMatch(/event:lessonCompleted/)
  })
})





