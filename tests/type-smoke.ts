import {
  type FieldValidationState,
  type GetterMap,
  type ThemeValue,
  getProperty,
  updateSetting
} from '../src/11-keyof-mapped-types'
import {
  type FirstArgument,
  type Flatten,
  type FunctionReturn,
  type ToArrayWithoutDistribution,
  type UnwrapPromise,
  fetchAdvancedTitle,
  sumPair
} from '../src/12-conditional-infer'
import {
  type CourseDraft,
  type DraftPatch,
  type NonNullableFields,
  type StrictText,
  applyCoursePatch,
  removeNullableFields
} from '../src/13-utility-types'
import {
  type EventPayload,
  TypedEventBus,
  type LearningEventMap
} from '../src/14-advanced-generics-practice'

// 这个文件主要给 `npm run typecheck` 使用。
// 它的目标不是跑复杂逻辑，而是做“类型烟雾测试”：
// 如果第三阶段的高级类型有任何推导关系被改坏，这个文件通常会第一时间报错。

function expectType<T>(_value: T): void {
  // 这里只需要编译通过，不需要运行时逻辑。
  void _value
}

const theme: ThemeValue = 'dark'
expectType<'light' | 'dark'>(theme)

const validationState: FieldValidationState<{
  title: string
  completed: boolean
}> = {
  title: true,
  completed: false
}
expectType<boolean>(validationState.title)

const getterMap: GetterMap<{
  title: string
  count: number
}> = {
  getTitle: () => 'ts',
  getCount: () => 1
}
expectType<number>(getterMap.getCount())

const settings = {
  theme: 'light' as const,
  language: 'zh-CN' as const,
  fontSize: 16,
  notificationsEnabled: true
}
expectType<'light'>(getProperty(settings, 'theme'))
expectType<number>(updateSetting(settings, 'fontSize', 20).fontSize)

const flattenedValue: Flatten<string[]> = 'typescript'
expectType<string>(flattenedValue)

const promiseValue: UnwrapPromise<ReturnType<typeof fetchAdvancedTitle>> = 'conditional + infer'
expectType<string>(promiseValue)

const returnValue: FunctionReturn<typeof sumPair> = 12
expectType<number>(returnValue)

const firstArg: FirstArgument<typeof sumPair> = 1
expectType<number>(firstArg)

const nonDistributedArray: ToArrayWithoutDistribution<string | number> = ['ts', 1]
expectType<Array<string | number>>(nonDistributedArray)

const patch: DraftPatch = {
  title: 'updated title'
}
expectType<string | undefined>(patch.title)

const course: CourseDraft = {
  id: 1,
  title: 'utility',
  description: null,
  published: false,
  tags: ['ts']
}

const patchedCourse = applyCoursePatch(course, patch)
const strictCourse: NonNullableFields<CourseDraft> = removeNullableFields(patchedCourse)
expectType<string>(strictCourse.description)

const strictText: StrictText = 'hello'
expectType<string>(strictText)

const eventBus = new TypedEventBus<LearningEventMap>()
eventBus.on('lessonCompleted', (payload) => {
  expectType<number>(payload.lessonId)
  expectType<number>(payload.score)
})

const loginPayload: EventPayload<LearningEventMap, 'login'> = {
  userId: 'u-1',
  timestamp: 1741939200000
}
expectType<string>(loginPayload.userId)

export {}


