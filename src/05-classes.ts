import { add, multiply } from './lib/calculator'
import { printResult, printSection } from './utils/lesson'

export interface Greeter {
  greet(): string
}

abstract class Person {
  constructor(
    public name: string,
    protected age: number
  ) {}

  get summary(): string {
    return `${this.name}，${this.age} 岁`
  }

  abstract getRole(): string
}

export class Student extends Person implements Greeter {
  static campus = 'Online Learning'

  private studyHours = 0

  constructor(
    name: string,
    age: number,
    private readonly track: string
  ) {
    super(name, age)
  }

  study(hours: number): void {
    this.studyHours += hours
  }

  greet(): string {
    return `你好，我是 ${this.name}，正在学习 ${this.track}`
  }

  get progress(): string {
    return `${this.track} 已学习 ${this.studyHours} 小时`
  }

  getRole(): string {
    return 'student'
  }
}

export function runClassesLesson(): void {
  printSection('05 类与模块：class、extends、implements、访问修饰符、getter、static、import/export')

  const student = new Student('Charles', 18, 'TypeScript')
  student.study(6)

  printResult('问候语', student.greet())
  printResult('个人摘要', student.summary)
  printResult('学习进度', student.progress)
  printResult('角色', student.getRole())
  printResult('静态属性', Student.campus)
  printResult('模块导入 add', add([10, 20]))
  printResult('模块导入 multiply', multiply([6, 7]))
}

