export interface DataEntity {
  name: string
  fields: string[]
  relationships: { target: string; type: string }[]
}

export interface ProjectBrief {
  summary: string
  targetUsers: string
  coreFeatures: string[]
  techStack: string[]
  pages: string[]
  dataModel: DataEntity[]
  buildPhases: string[]
  risks: string[]
  starterPrompt: string
}
