import { z } from 'zod'

export const taskExampleSchema = z.object({
  input: z.string().min(1),
  output: z.string().min(1),
  explanation: z.string().optional(),
})

export const taskRubricSchema = z.object({
  mustHave: z.array(z.string().min(1)).min(1),
  failIf: z.array(z.string().min(1)).min(1),
  edgeCases: z.array(z.string().min(1)).min(1),
})

export const taskSchema = z
  .object({
    id: z.string().min(1),
    title: z.string().min(1),
    category: z.enum(['fundamentals', 'easy', 'medium', 'hard']),
    language: z.enum(['js', 'ts', 'react']),
    pattern: z.string().min(1),
    statement: z.string().min(1),
    examples: z.array(taskExampleSchema).min(1),
    constraints: z.array(z.string()).default([]),
    starterCode: z.string().min(1),
    rubric: taskRubricSchema,
    teacherFocus: z.array(z.string().min(1)).min(1),
    consoleEnabled: z.boolean(),
  })
  .superRefine((task, ctx) => {
    if (task.language === 'js' && !task.consoleEnabled) {
      ctx.addIssue({
        code: 'custom',
        path: ['consoleEnabled'],
        message: 'Для language=js consoleEnabled должен быть true',
      })
    }
    if (task.language !== 'js' && task.consoleEnabled) {
      ctx.addIssue({
        code: 'custom',
        path: ['consoleEnabled'],
        message: 'Для ts/react consoleEnabled должен быть false',
      })
    }
  })

export type ParsedTask = z.infer<typeof taskSchema>
