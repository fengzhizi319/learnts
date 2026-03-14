import { printResult, printSection } from './utils/lesson'

// 现代 TypeScript 项目里，通常更推荐 ES Module（也就是 import / export）。
// 但是很多旧代码、历史代码，或者一些教学场景里，仍然会看到 namespace。
// 所以这一章的目的不是推荐你大量使用它，
// 而是帮助你“看得懂旧代码”，并理解它和模块的差异。

export namespace LearningToolkit {
  // namespace 内部也可以继续导出类型。
  export interface LessonNote {
    title: string
    summary: string
  }

  // 嵌套 namespace：这在老项目里很常见。
  export namespace Validators {
    export function isLongEnough(value: string, minLength: number): boolean {
      return value.trim().length >= minLength
    }

    export function containsKeyword(value: string, keyword: string): boolean {
      return value.toLowerCase().includes(keyword.toLowerCase())
    }
  }

  export function createNote(title: string, summary: string): LessonNote {
    return { title, summary }
  }

  export function formatNote(note: LessonNote): string {
    return `${note.title}：${note.summary}`
  }
}

// 这里额外准备一个 namespace，展示“同一文件里可以存在多个命名空间”。
export namespace ScoreBoard {
  export type Grade = 'A' | 'B' | 'C'

  export function evaluate(score: number): Grade {
    if (score >= 90) {
      return 'A'
    }

    if (score >= 75) {
      return 'B'
    }

    return 'C'
  }
}

export function runNamespacesLesson(): void {
  printSection('08 命名空间：namespace、嵌套 namespace、与 ES Module 的区别')

  const note = LearningToolkit.createNote(
    'namespace 的用途',
    '帮助你组织旧式代码，并理解历史项目中的命名冲突解决方式'
  )

  const validLength = LearningToolkit.Validators.isLongEnough(note.summary, 12)
  const containsWord = LearningToolkit.Validators.containsKeyword(note.summary, '代码')
  const grade = ScoreBoard.evaluate(88)

  printResult('namespace 创建对象', note)
  printResult('namespace 格式化', LearningToolkit.formatNote(note))
  printResult('嵌套 namespace 校验长度', validLength)
  printResult('嵌套 namespace 校验关键字', containsWord)
  printResult('另一个 namespace 示例', grade)
}

