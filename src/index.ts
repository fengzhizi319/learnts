import { runPrimitivesLesson } from './01-primitives'
import { runFunctionsLesson } from './02-functions'
import { runObjectsLesson } from './03-objects'
import { runUnionsAndGenericsLesson } from './04-unions-generics'
import { runClassesLesson } from './05-classes'
import { runAsyncLesson } from './06-async'
import { runAdvancedTypeGuardsLesson } from './07-advanced-type-guards'
import { runNamespacesLesson } from './08-namespaces'
import { runDeclarationFilesLesson } from './09-declaration-files'
import { runDecoratorsLesson } from './10-decorators'
import { runSandboxDemo } from './sandbox'

async function main(): Promise<void> {
  console.log('欢迎来到 TypeScript 学习测试工程。')
  console.log('当前分支是第二阶段真实快照，建议先学习 01 -> 06，再学习 07 -> 10。')
  console.log('最后可以在 `src/sandbox.ts` 自由修改代码，观察类型提示。')

  runPrimitivesLesson()
  runFunctionsLesson()
  runObjectsLesson()
  runUnionsAndGenericsLesson()
  runClassesLesson()
  await runAsyncLesson()
  runAdvancedTypeGuardsLesson()
  runNamespacesLesson()
  runDeclarationFilesLesson()
  runDecoratorsLesson()
  runSandboxDemo()

  console.log('\n第一阶段 + 第二阶段示例已运行完成，接下来可以执行 `npm run exercise` 进入练习模式。')
}

main().catch((error: unknown) => {
  console.error('运行学习示例时发生错误:', error)
  throw error
})
