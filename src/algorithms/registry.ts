import { bubbleSort } from './sorting/bubbleSort'
import { gnomeSort } from './sorting/gnomeSort'
import { selectionSort } from './sorting/selectionSort'
import type { BaseStep, Step, StepVisualizer } from './types'
import SortingVisualizer from '../components/visualizers/SortingVisualizer'

export interface AlgorithmCategory {
  id: string
  label: string
  glyph: string
}

export interface AnyAlgorithm {
  id: string
  title: string
  category: string
  tag: string
  description: string
  complexity: string
  glyph: string
  visualizerKind: Step['kind']
  code: string
  generateSteps: (input: number[]) => BaseStep[]
  Visualizer: StepVisualizer<BaseStep>
}

export type Algorithm = AnyAlgorithm

function defineAlgorithm<T extends BaseStep>(
  config: Omit<AnyAlgorithm, 'generateSteps' | 'Visualizer'> & {
    generateSteps: (input: number[]) => T[]
    Visualizer: StepVisualizer<T>
  },
): AnyAlgorithm {
  return {
    ...config,
    generateSteps: (input) => config.generateSteps(input),
    Visualizer: config.Visualizer as StepVisualizer<BaseStep>,
  }
}

export const categories: AlgorithmCategory[] = [
  { id: 'sort', label: 'Сортировки', glyph: '↕' },
  { id: 'search', label: 'Поиск', glyph: '⌕' },
  { id: 'graph', label: 'Графы', glyph: '◌' },
  { id: 'path', label: 'Поиск пути', glyph: '⌁' },
  { id: 'structure', label: 'Структуры данных', glyph: '▦' },
  { id: 'dp', label: 'Динамика', glyph: '▰' },
]

const bubbleSortCode = `function bubbleSort(arr) {
  const result = [...arr];

  for (let i = 0; i < result.length - 1; i++) {
    for (let j = 0; j < result.length - 1 - i; j++) {
      if (result[j] > result[j + 1]) {
        [result[j], result[j + 1]] = [result[j + 1], result[j]];
      }
    }
  }

  return result;
}`

const selectionSortCode = `function selectionSort(arr) {
  const result = [...arr];
  
  for (let i = 0; i < result.length - 1; i++) {

    let minIndex = i;
 
    for (let j = i + 1; j < result.length; j++) {
      if (result[j] < result[minIndex]) {
        minIndex = j; // Запоминаем индекс нового минимума
      }
    }

    if (minIndex !== i) {
      [result[i], result[minIndex]] = [result[minIndex], result[i]];
    }

  }

  return result;
}`

const gnomeSortCode = `function gnomeSort(arr) {
  const result = [...arr];
  let index = 1;

  while (index < result.length) {
    if (index === 0 || result[index] >= result[index - 1]) {
      index++;
    } else {
      [result[index], result[index - 1]] = [result[index - 1], result[index]];
      index--;
    }
  }

  return result;
}`

export const algorithms: AnyAlgorithm[] = [
  defineAlgorithm({
    id: 'bubble-sort',
    title: 'Пузырьковая сортировка',
    category: 'sort',
    tag: 'Сортировки',
    description: 'Соседние элементы меняются местами, пока самый большой не всплывёт в конец.',
    complexity: 'O(n²)',
    glyph: '↕',
    visualizerKind: 'array',
    code: bubbleSortCode,
    generateSteps: bubbleSort,
    Visualizer: SortingVisualizer,
  }),
  defineAlgorithm({
    id: 'selection-sort',
    title: 'Сортировка выбором',
    category: 'sort',
    tag: 'Сортировки',
    description: 'Находит минимальный элемент и ставит его на очередную позицию.',
    complexity: 'O(n²)',
    glyph: '↕',
    visualizerKind: 'array',
    code: selectionSortCode,
    generateSteps: selectionSort,
    Visualizer: SortingVisualizer,
  }),
  defineAlgorithm({
    id: 'gnome-sort',
    title: 'Гномья сортировка',
    category: 'sort',
    tag: 'Сортировки',
    description: 'Сравнивает соседние элементы и отступает назад после каждого обмена.',
    complexity: 'O(n²)',
    glyph: '↕',
    visualizerKind: 'array',
    code: gnomeSortCode,
    generateSteps: gnomeSort,
    Visualizer: SortingVisualizer,
  }),
]

export const initialCategory = categories[0].id

export function getAlgorithm(id: string | undefined): AnyAlgorithm | undefined {
  return algorithms.find((algorithm) => algorithm.id === id)
}
