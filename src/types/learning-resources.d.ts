// 这是一个“声明文件（declaration file）”。
// 它的特点是：
// 1. 主要描述“类型信息”
// 2. 通常不包含真正的运行时代码
// 3. 用来告诉 TypeScript：某些全局对象、第三方库、环境变量长什么样

// 这里声明一个全局命名空间，模拟“学习资源中心”的类型定义。
declare namespace LearningResources {
  type Difficulty = 'beginner' | 'intermediate' | 'advanced'

  interface Resource {
    id: string
    title: string
    difficulty: Difficulty
    tags: string[]
  }

  interface RuntimeConfig {
    currentStage: 'phase-1' | 'phase-2'
    enableNotes: boolean
  }
}

// 这里声明一个全局常量的“类型”。
// 注意：它只在类型系统中存在，不会自动生成真实变量。
declare const __LEARNING_STAGE__: 'phase-1' | 'phase-2'

