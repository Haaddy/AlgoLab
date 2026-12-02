import type {  ArrayStep } from "./types";





export function selectionSort(arr: number[]): ArrayStep[] {
  const result = [...arr]; // 2
  const sorted: number[] = [];
  const steps: ArrayStep[] = []; 

  const record = (
    comparing: number[] = [],
    swapped: [number, number] | null = null,
    active: number | null = null,
    line = 2,
  ) => {
    steps.push({
      kind:'array',
      array: [...result],
      comparing: [...comparing],
      swapped,
      sorted: [...sorted],
      active,
      line,
    })
  }

  record();
  for (let i = 0; i < result.length - 1; i++) { // 4
    let minIndex = i; // 5
   

    for (let j = i + 1; j < result.length; j++) {//7
        record([ minIndex, j], null, minIndex, 9) 
      if (result[j] < result[minIndex]) { // 8
        minIndex = j; // 9
         record([], null, j, 10)
      }
    }

    if (minIndex !== i) { //12
      [result[i], result[minIndex]] = [result[minIndex], result[i]]; //13
      record([i, minIndex], [i, minIndex], i,15)
    }

    sorted.push(i);
    record([], null, null, 4);
  }

    record([], null, null, 20);

  return steps; //17
}