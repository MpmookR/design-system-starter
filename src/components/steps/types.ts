export type StepStatus = 'todo' | 'done' | 'attention'

export interface Step {
  id: string
  label: string
  status: StepStatus
  /** Can't be opened yet, such as a step after an unanswered one. */
  isLocked?: boolean
}

export interface StepsProps {
  steps: Step[]
  currentId: string
  onSelect: (id: string) => void
}
