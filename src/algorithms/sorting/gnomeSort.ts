import type {  ArrayStep } from './types'

export function gnomeSort(input: number[]): ArrayStep[] {
  const result = [...input]
  const sorted: number[] = []
  const steps: ArrayStep[] = []

  const record = (
    comparing: number[] = [],
    swapped: [number, number] | null = null,
    active: number | null = null,
    line = 2,
  ) => {
    steps.push({
      kind: 'array',
      array: [...result],
      comparing: [...comparing],
      swapped,
      sorted: [...sorted],
      active,
      line,
    })
  }

  const markPrefix = (count: number) => {
    sorted.length = 0
    for (let k = 0; k < count; k++) {
      sorted.push(k)
    }
  }

  record()

  let index = 1

  while (index < result.length) {
    if (index > 0) {
      record([index - 1, index], null, index, 6)
    }

    if (index === 0 || result[index] >= result[index - 1]) {
      index++
      markPrefix(index)
      record([], null, null, 7)
    } else {
      const temp = result[index]
      result[index] = result[index - 1]
      result[index - 1] = temp
      record([index - 1, index], [index - 1, index], index - 1, 9)

      index--
      markPrefix(index)
      record([], null, null, 10)
    }
  }

  markPrefix(result.length)
  record([], null, null, 14)

  return steps
}
