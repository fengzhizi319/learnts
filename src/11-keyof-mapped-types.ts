import { printResult, printSection } from './utils/lesson'

// 第三阶段开始，我们会把关注点从“如何写类型”提升到“如何操作类型”。
// 这一章先从两个最常用的能力开始：
// 1. keyof：从对象类型里提取“所有键”
// 2. mapped types：像遍历对象一样，批量改造一个类型

export interface UserSettings {
  theme: 'light' | 'dark'
  language: 'zh-CN' | 'en-US'
  fontSize: number
  notificationsEnabled: boolean
}

// `keyof UserSettings` 会得到：
// 'theme' | 'language' | 'fontSize' | 'notificationsEnabled'
export type UserSettingsKey = keyof UserSettings

// 索引访问类型（indexed access type）：
// `UserSettings['theme']` 表示“取出某个属性对应的类型”。
export type ThemeValue = UserSettings['theme']

// mapped type 的经典写法：
// 遍历 T 的所有 key，把每个字段都映射成 boolean。
// 这很适合做“表单是否已填写”“字段是否可编辑”之类的状态模型。
export type FieldValidationState<T> = {
  [K in keyof T]: boolean
}

// 再举一个 mapped type：
// 把所有字段都变成 readonly。
export type ReadonlySettings<T> = {
  readonly [K in keyof T]: T[K]
}

// 再举一个：
// 把所有字段都变成可选。
export type PartialSettings<T> = {
  [K in keyof T]?: T[K]
}

// 泛型 + keyof 的常见实战：
// 只允许传入对象里真实存在的 key。
export function getProperty<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

// 这个函数示范：你可以把“字段名”和“字段值类型”绑定起来。
export function updateSetting<K extends keyof UserSettings>(
  settings: UserSettings,
  key: K,
  value: UserSettings[K]
): UserSettings {
  return {
    ...settings,
    [key]: value
  }
}

// 键重映射（key remapping）是 mapped types 的进阶能力。
// 下面这个类型会把原来的 key 变成：
// theme -> getTheme
// language -> getLanguage
// ...
export type GetterMap<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]
}

export function createGetterMap(settings: UserSettings): GetterMap<UserSettings> {
  return {
    getTheme: () => settings.theme,
    getLanguage: () => settings.language,
    getFontSize: () => settings.fontSize,
    getNotificationsEnabled: () => settings.notificationsEnabled
  }
}

export function runKeyofAndMappedTypesLesson(): void {
  printSection('11 高级类型：keyof、索引访问类型、mapped types、键重映射')

  const settings: UserSettings = {
    theme: 'dark',
    language: 'zh-CN',
    fontSize: 16,
    notificationsEnabled: true
  }

  // 这里使用 FieldValidationState<UserSettings>，
  // 你会看到：它自动根据 UserSettings 的字段生成同名布尔结构。
  const validationState: FieldValidationState<UserSettings> = {
    theme: true,
    language: true,
    fontSize: false,
    notificationsEnabled: true
  }

  const partialUpdate: PartialSettings<UserSettings> = {
    fontSize: 18
  }

  const readonlySnapshot: ReadonlySettings<UserSettings> = settings
  const getters = createGetterMap(settings)
  const updatedSettings = updateSetting(settings, 'fontSize', 20)

  printResult('keyof + 泛型读取 theme', getProperty(settings, 'theme'))
  printResult('mapped type 生成字段校验状态', validationState)
  printResult('mapped type 生成可选更新对象', partialUpdate)
  printResult('mapped type 生成只读快照', readonlySnapshot)
  printResult('键重映射生成的 getter 值', getters.getNotificationsEnabled())
  printResult('绑定 key 与 value 类型后的更新结果', updatedSettings)
}

