export type InterviewLevel = 'junior' | 'middle' | 'senior'

export type InterviewStatus = 'new' | 'again' | 'learning' | 'known'

export type InterviewQuestion = {
  id: string
  category: string
  title: string
  answer: string
  tags: string[]
  level: InterviewLevel | null
}

export type InterviewProgressMap = Record<string, Exclude<InterviewStatus, 'new'>>
