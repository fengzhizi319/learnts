import { printResult, printSection } from './utils/lesson'

export type Formatter = (value: string, upperCase?: boolean) => string

export function buildGreeting(name: string, title = '同学'): string {
  return `你好，${title} ${name}`
}

export function sumAll(...numbers: number[]): number {
  return numbers.reduce((total, current) => total + current, 0)
}

export function formatValue(value: string): string
export function formatValue(value: number): string
export function formatValue(value: string | number): string {
  return typeof value === 'number' ? `数字:${value.toFixed(1)}` : `文本:${value.trim()}`
}

export function makeFormatter(prefix: string): Formatter {
  return (value, upperCase = false) => {
    const finalValue = upperCase ? value.toUpperCase() : value
    return `${prefix}${finalValue}`
  }
}

export function runFunctionsLesson(): void {
  printSection('02 函数：参数类型、默认参数、可选参数、剩余参数、函数重载')

  const formatter = makeFormatter('学习状态：')

  printResult('默认参数', buildGreeting('Charles'))
  printResult('剩余参数', sumAll(10, 20, 30, 40))
  printResult('重载 - string', formatValue('  ready  '))
  printResult('重载 - number', formatValue(88.8))
  printResult('函数类型别名', formatter('持续练习', true))
}

