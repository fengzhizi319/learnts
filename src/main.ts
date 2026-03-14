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
import './styles.css'

// 第四阶段新增浏览器入口。
// 这个页面不是要替代命令行学习方式，
// 而是给你一个更“工程化”的预览方式：
// - 用 Vite 启动开发服务器
// - 在浏览器里看项目结构
// - 点击按钮，把各阶段示例输出到页面日志与浏览器控制台

type StageCard = {
  id: string
  title: string
  description: string
  files: string[]
  run?: () => Promise<void> | void
}

const stages: StageCard[] = [
  {
    id: 'phase-1',
    title: '第一阶段：基础入门',
    description: '从基础类型、函数、对象、联合类型、类、异步开始，建立 TypeScript 基础认知。',
    files: [
      'src/01-primitives.ts',
      'src/02-functions.ts',
      'src/03-objects.ts',
      'src/04-unions-generics.ts',
      'src/05-classes.ts',
      'src/06-async.ts'
    ],
    run: async () => {
      runPrimitivesLesson()
      runFunctionsLesson()
      runObjectsLesson()
      runUnionsAndGenericsLesson()
      runClassesLesson()
      await runAsyncLesson()
    }
  },
  {
    id: 'phase-2',
    title: '第二阶段：进阶主题',
    description: '继续学习类型守卫、命名空间、声明文件与装饰器，理解 TypeScript 在复杂场景中的能力。',
    files: [
      'src/07-advanced-type-guards.ts',
      'src/08-namespaces.ts',
      'src/09-declaration-files.ts',
      'src/10-decorators.ts'
    ],
    run: () => {
      runAdvancedTypeGuardsLesson()
      runNamespacesLesson()
      runDeclarationFilesLesson()
      runDecoratorsLesson()
    }
  },
  {
    id: 'phase-3',
    title: '第三阶段：高级类型',
    description: '学习 keyof、mapped types、conditional types、infer 和高级泛型实战。',
    files: [
      'src/11-keyof-mapped-types.ts',
      'src/12-conditional-infer.ts',
      'src/13-utility-types.ts',
      'src/14-advanced-generics-practice.ts'
    ],
    run: () => {
      runKeyofAndMappedTypesLesson()
      runConditionalAndInferLesson()
      runUtilityTypesLesson()
      runAdvancedGenericsPracticeLesson()
    }
  },
  {
    id: 'phase-4',
    title: '第四阶段：工程化版',
    description: '这一阶段不再增加语法点，而是加入 Vite、Vitest、ESLint、Prettier，让项目更接近真实开发。',
    files: [
      'index.html',
      'src/main.ts',
      'src/styles.css',
      'vite.config.ts',
      'vitest.config.ts',
      'eslint.config.mjs',
      '.prettierrc.json'
    ]
  },
  {
    id: 'sandbox',
    title: 'Sandbox：自由实验区',
    description: '在这里故意写错类型、改造示例、验证提示，是最适合真正“上手”的地方。',
    files: ['src/sandbox.ts'],
    run: () => {
      runSandboxDemo()
    }
  }
]

const commandList = [
  'npm run dev        # 继续使用 CLI 方式运行完整课程',
  'npm run dev:web    # 启动 Vite 浏览器预览',
  'npm run test       # 使用 Vitest 执行测试',
  'npm run lint       # 使用 ESLint 做静态检查',
  'npm run format     # 使用 Prettier 统一格式',
  'npm run build      # 同时构建 CLI 和 Web 版本'
]

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('未找到 #app 容器，无法渲染第四阶段页面。')
}

app.innerHTML = `
  <div class="page">
    <header class="hero">
      <p class="badge">Phase 04 · 工程化版</p>
      <h1>TypeScript 学习测试工程</h1>
      <p class="lead">
        你现在看到的是第四阶段新增的浏览器预览入口。它和命令行版本并存：
        命令行适合按章节跑示例，浏览器适合总览项目结构、快速点击运行、体验更工程化的开发流程。
      </p>
    </header>

    <section class="panel">
      <h2>推荐命令</h2>
      <pre class="code-block">${commandList.join('\n')}</pre>
    </section>

    <section class="panel action-panel">
      <h2>快速操作</h2>
      <div class="action-row">
        <button data-action="run-all">运行全部阶段示例</button>
        <button data-action="run-phase-1">运行第一阶段</button>
        <button data-action="run-phase-2">运行第二阶段</button>
        <button data-action="run-phase-3">运行第三阶段</button>
        <button data-action="run-sandbox">运行 Sandbox</button>
        <button data-action="clear-log" class="secondary">清空日志</button>
      </div>
      <p class="hint">提示：页面会把输出同时写到页面日志区和浏览器控制台，方便你对照查看。</p>
    </section>

    <section class="grid">
      ${stages
        .map(
          (stage) => `
            <article class="card">
              <h3>${stage.title}</h3>
              <p>${stage.description}</p>
              <ul>
                ${stage.files.map((file) => `<li><code>${file}</code></li>`).join('')}
              </ul>
              ${stage.run ? `<button data-stage-id="${stage.id}">运行这一部分</button>` : '<span class="coming-soon">本阶段以工程配置为主</span>'}
            </article>
          `
        )
        .join('')}
    </section>

    <section class="panel">
      <div class="log-header">
        <h2>页面日志</h2>
        <span>浏览器控制台也会同步输出</span>
      </div>
      <pre id="lesson-log" class="log-output"></pre>
    </section>
  </div>
`

const logOutputElement = document.querySelector<HTMLPreElement>('#lesson-log')

if (!logOutputElement) {
  throw new Error('未找到日志输出区域。')
}

const logOutput = logOutputElement

function appendLog(message: string): void {
  logOutput.textContent += `${message}\n`
  logOutput.scrollTop = logOutput.scrollHeight
}

function formatConsoleArgs(args: unknown[]): string {
  return args
    .map((arg) => {
      if (typeof arg === 'string') {
        return arg
      }

      try {
        return JSON.stringify(arg, null, 2)
      } catch {
        return String(arg)
      }
    })
    .join(' ')
}

async function captureConsole(title: string, action: () => Promise<void> | void): Promise<void> {
  const originalLog = console.log
  const originalError = console.error

  appendLog(`\n>>> ${title}`)

  console.log = (...args: unknown[]) => {
    appendLog(formatConsoleArgs(args))
    originalLog(...args)
  }

  console.error = (...args: unknown[]) => {
    appendLog(`[error] ${formatConsoleArgs(args)}`)
    originalError(...args)
  }

  try {
    await action()
    appendLog(`<<< ${title} 完成`)
  } catch (error) {
    appendLog(`<<< ${title} 失败: ${String(error)}`)
    throw error
  } finally {
    console.log = originalLog
    console.error = originalError
  }
}

async function runStageById(stageId: string): Promise<void> {
  const stage = stages.find((item) => item.id === stageId)

  if (!stage?.run) {
    appendLog(`未找到可运行的阶段：${stageId}`)
    return
  }

  await captureConsole(stage.title, stage.run)
}

async function runAllLessons(): Promise<void> {
  await runStageById('phase-1')
  await runStageById('phase-2')
  await runStageById('phase-3')
  await runStageById('sandbox')
}

document.querySelectorAll<HTMLButtonElement>('[data-stage-id]').forEach((button) => {
  button.addEventListener('click', async () => {
    const stageId = button.dataset.stageId

    if (!stageId) {
      return
    }

    await runStageById(stageId)
  })
})

document.querySelector<HTMLButtonElement>('[data-action="run-all"]')?.addEventListener('click', async () => {
  await runAllLessons()
})

document.querySelector<HTMLButtonElement>('[data-action="run-phase-1"]')?.addEventListener('click', async () => {
  await runStageById('phase-1')
})

document.querySelector<HTMLButtonElement>('[data-action="run-phase-2"]')?.addEventListener('click', async () => {
  await runStageById('phase-2')
})

document.querySelector<HTMLButtonElement>('[data-action="run-phase-3"]')?.addEventListener('click', async () => {
  await runStageById('phase-3')
})

document.querySelector<HTMLButtonElement>('[data-action="run-sandbox"]')?.addEventListener('click', async () => {
  await runStageById('sandbox')
})

document.querySelector<HTMLButtonElement>('[data-action="clear-log"]')?.addEventListener('click', () => {
  logOutput.textContent = ''
})

appendLog('第四阶段页面已加载。你可以点击按钮运行各阶段示例。')


