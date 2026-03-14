import { printResult, printSection } from './utils/lesson'

// 这一章演示：声明文件虽然不提供运行时代码，
// 但它能让我们在“类型层面”安全地描述外部世界。

// `typeof __LEARNING_STAGE__` 在这里是“类型查询”。
// 它读取的是声明文件里的类型，不会去运行这个变量。
export type ProjectStage = typeof __LEARNING_STAGE__

// 这个函数使用了在 `src/types/learning-resources.d.ts` 中声明的全局类型。
export function createResourceCard(resource: LearningResources.Resource): string {
  return `[${resource.difficulty}] ${resource.title} (${resource.tags.join(', ')})`
}

export function createRuntimeConfig(stage: ProjectStage): LearningResources.RuntimeConfig {
  return {
    currentStage: stage,
    enableNotes: stage === 'phase-2'
  }
}

export function groupResourcesByDifficulty(
  resources: LearningResources.Resource[]
): Record<LearningResources.Difficulty, LearningResources.Resource[]> {
  const grouped: Record<LearningResources.Difficulty, LearningResources.Resource[]> = {
    beginner: [],
    intermediate: [],
    advanced: []
  }

  for (const resource of resources) {
    grouped[resource.difficulty].push(resource)
  }

  return grouped
}

export function runDeclarationFilesLesson(): void {
  printSection('09 声明文件：declare、全局类型、环境描述、类型查询 typeof')

  // 这里的类型全部来自 .d.ts 文件。
  const resources: LearningResources.Resource[] = [
    {
      id: 'res-01',
      title: 'TypeScript Handbook',
      difficulty: 'beginner',
      tags: ['official', 'docs']
    },
    {
      id: 'res-02',
      title: 'Advanced Narrowing',
      difficulty: 'advanced',
      tags: ['narrowing', 'guards']
    },
    {
      id: 'res-03',
      title: 'Decorator Guide',
      difficulty: 'intermediate',
      tags: ['decorator', 'class']
    }
  ]

  const stage: ProjectStage = 'phase-2'
  const config = createRuntimeConfig(stage)
  const grouped = groupResourcesByDifficulty(resources)

  printResult('声明文件类型生成资源卡片', createResourceCard(resources[0]!))
  printResult('声明文件类型生成运行配置', config)
  printResult('按难度分组的资源', grouped)
}

