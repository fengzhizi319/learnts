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
import { runKeyofAndMappedTypesLesson } from './11-keyof-mapped-types'
import { runConditionalAndInferLesson } from './12-conditional-infer'
import { runUtilityTypesLesson } from './13-utility-types'
import { runAdvancedGenericsPracticeLesson } from './14-advanced-generics-practice'
import { runSandboxDemo } from './sandbox'

async function main(): Promise<void> {
  console.log('欢迎来到 TypeScript 学习测试工程。')
  console.log('第一阶段建议按 01 -> 06 学习，第二阶段建议继续阅读 07 -> 10，第三阶段建议继续阅读 11 -> 14。')
  console.log('第四阶段建议查看 `src/main.ts`、`vite.config.mjs`、`vitest.config.mjs`、`eslint.config.mjs`。')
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
  runKeyofAndMappedTypesLesson()
  runConditionalAndInferLesson()
  runUtilityTypesLesson()
  runAdvancedGenericsPracticeLesson()
  runSandboxDemo()

  console.log('\n第一阶段 + 第二阶段 + 第三阶段示例已运行完成。若要体验第四阶段，请执行 `npm run dev:web`。')
}

main().catch((error: unknown) => {
  console.error('运行学习示例时发生错误:', error)
  throw error
})





