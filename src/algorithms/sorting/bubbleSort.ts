import type { ArrayStep } from './types'

export function bubbleSort(input: number[]): ArrayStep[] {
  const work = [...input] // array copy
  const sorted: number[] = [] // sorted elements index
  const steps: ArrayStep[] = [] // step list

  const record = (
    comparing: number[] = [],
    swapped: [number, number] | null = null,
    active: number | null = null,
    line = 2,
  ) => {
    steps.push({
      kind:'array',
      array: [...work],
      comparing: [...comparing],
      swapped,
      sorted: [...sorted],
      active,
      line,
    })
  }

  record()

  for (let i = 0; i < work.length - 1; i++) {
    for (let j = 0; j < work.length - 1 - i; j++) {
      record([j, j + 1], null, j, 6)

      if (work[j] > work[j + 1]) {
        const temp = work[j]
        work[j] = work[j + 1]
        work[j + 1] = temp
        record([j, j + 1], [j, j + 1], j, 7)
      }
    }

    sorted.push(work.length - 1 - i)
    record([], null, null, 4)
  }

  if (sorted.length < work.length) {
    sorted.push(0)
  }
  record([], null, null, 12)

  return steps
}
