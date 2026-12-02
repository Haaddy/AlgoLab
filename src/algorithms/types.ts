import type { ComponentType } from 'react'
import type { ArrayStep } from './sorting/types'

export type StepKind = 'array'

export interface BaseStep { // общая часть любого шага
  kind: StepKind
  line?: number
  active?: number | null
}

export type StepVisualizer<T extends BaseStep = BaseStep> = ComponentType<{ //  тип компонента, который умеет рисовать шаг конкретного типа 
  step: T | undefined
}>



export type Step = ArrayStep