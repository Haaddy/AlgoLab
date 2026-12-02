import type { BaseStep } from '../types'

export interface ArrayStep extends BaseStep {
  kind: 'array'
  array: number[]
  comparing: number[]
  swapped: [number, number] | null
  sorted: number[],
}
