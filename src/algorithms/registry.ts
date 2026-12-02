import { bubbleSort } from './sorting/bubbleSort'
import { gnomeSort } from './sorting/gnomeSort'
import { selectionSort } from './sorting/selectionSort'
import type { SortStep } from './sorting/types'

export interface AlgorithmCategory {
  id: string
  label: string
  glyph: string
}

export type VisualizerType = 'sorting'

export interface Algorithm {
  id: string
  category: string
  tag: string
  title: string
  description: string
  complexity: string
  glyph: string
  visualizer: VisualizerType
  code: string
  generateSteps?: (input: number[]) => SortStep[]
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

export const algorithms: Algorithm[] = [
  {
    id: 'bubble-sort',
    category: 'sort',
    tag: 'Сортировки',
    title: 'Пузырьковая сортировка',
    description: 'Соседние элементы меняются местами, пока самый большой не всплывёт в конец.',
    complexity: 'O(n²)',
    glyph: '↕',
    visualizer: 'sorting',
    code: bubbleSortCode,
    generateSteps: bubbleSort,
  },
  {
    id: 'quick-sort',
    category: 'sort',
    tag: 'Сортировки',
    title: 'Быстрая сортировка',
    description: 'Разделяет массив вокруг опорного элемента и рекурсивно сортирует части.',
    complexity: 'O(n log n)',
    glyph: '↕',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'merge-sort',
    category: 'sort',
    tag: 'Сортировки',
    title: 'Сортировка слиянием',
    description: 'Делит массив пополам, сортирует половины и сливает их обратно.',
    complexity: 'O(n log n)',
    glyph: '↕',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'insertion-sort',
    category: 'sort',
    tag: 'Сортировки',
    title: 'Сортировка вставками',
    description: 'Вставляет каждый элемент в нужное место уже отсортированной части.',
    complexity: 'O(n²)',
    glyph: '↕',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'selection-sort',
    category: 'sort',
    tag: 'Сортировки',
    title: 'Сортировка выбором',
    description: 'Находит минимальный элемент и ставит его на очередную позицию.',
    complexity: 'O(n²)',
    glyph: '↕',
    visualizer: 'sorting',
    code: selectionSortCode,
    generateSteps: selectionSort,
  },
  {
    id: 'gnome-sort',
    category: 'sort',
    tag: 'Сортировки',
    title: 'Гномья сортировка',
    description: 'Сравнивает соседние элементы и отступает назад после каждого обмена.',
    complexity: 'O(n²)',
    glyph: '↕',
    visualizer: 'sorting',
    code: gnomeSortCode,
    generateSteps: gnomeSort,
  },
  {
    id: 'heap-sort',
    category: 'sort',
    tag: 'Сортировки',
    title: 'Пирамидальная сортировка',
    description: 'Строит кучу и последовательно извлекает из неё максимальный элемент.',
    complexity: 'O(n log n)',
    glyph: '↕',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'counting-sort',
    category: 'sort',
    tag: 'Сортировки',
    title: 'Сортировка подсчётом',
    description: 'Считает частоты значений и восстанавливает отсортированный ряд.',
    complexity: 'O(n + k)',
    glyph: '↕',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'shell-sort',
    category: 'sort',
    tag: 'Сортировки',
    title: 'Сортировка Шелла',
    description: 'Сортирует удалённые друг от друга элементы, постепенно уменьшая шаг.',
    complexity: 'O(n log² n)',
    glyph: '↕',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'linear-search',
    category: 'search',
    tag: 'Поиск',
    title: 'Линейный поиск',
    description: 'Просматривает элементы по порядку до первого совпадения.',
    complexity: 'O(n)',
    glyph: '⌕',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'binary-search',
    category: 'search',
    tag: 'Поиск',
    title: 'Бинарный поиск',
    description: 'Делит отсортированный массив пополам на каждом шаге.',
    complexity: 'O(log n)',
    glyph: '⌕',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'jump-search',
    category: 'search',
    tag: 'Поиск',
    title: 'Прыжковый поиск',
    description: 'Делает большие шаги по массиву, затем уточняет найденный блок.',
    complexity: 'O(√n)',
    glyph: '⌕',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'interpolation-search',
    category: 'search',
    tag: 'Поиск',
    title: 'Интерполяционный поиск',
    description: 'Оценивает позицию по значению ключа вместо середины отрезка.',
    complexity: 'O(log log n)',
    glyph: '⌕',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'exponential-search',
    category: 'search',
    tag: 'Поиск',
    title: 'Экспоненциальный поиск',
    description: 'Сначала находит границы удвоением, потом ищет внутри диапазона.',
    complexity: 'O(log n)',
    glyph: '⌕',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'bfs',
    category: 'graph',
    tag: 'Графы',
    title: 'Поиск в ширину',
    description: 'Обходит граф слоями от стартовой вершины через очередь.',
    complexity: 'O(V + E)',
    glyph: '◌',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'dfs',
    category: 'graph',
    tag: 'Графы',
    title: 'Поиск в глубину',
    description: 'Идёт по одной ветви до конца, затем возвращается назад.',
    complexity: 'O(V + E)',
    glyph: '◌',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'topological-sort',
    category: 'graph',
    tag: 'Графы',
    title: 'Топологическая сортировка',
    description: 'Упорядочивает вершины так, чтобы ребра шли только вперёд.',
    complexity: 'O(V + E)',
    glyph: '◌',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'kruskal',
    category: 'graph',
    tag: 'Графы',
    title: 'Алгоритм Краскала',
    description: 'Собирает минимальное остовное дерево из самых дешёвых ребер.',
    complexity: 'O(E log E)',
    glyph: '◌',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'prim',
    category: 'graph',
    tag: 'Графы',
    title: 'Алгоритм Прима',
    description: 'Наращивает остовное дерево, добавляя ближайшую вершину.',
    complexity: 'O(E log V)',
    glyph: '◌',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'scc',
    category: 'graph',
    tag: 'Графы',
    title: 'Компоненты сильной связности',
    description: 'Находит группы вершин, достижимых друг из друга.',
    complexity: 'O(V + E)',
    glyph: '◌',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'dijkstra',
    category: 'path',
    tag: 'Поиск пути',
    title: 'Алгоритм Дейкстры',
    description: 'Строит кратчайшие пути в графе с неотрицательными весами.',
    complexity: 'O(E log V)',
    glyph: '⌁',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'a-star',
    category: 'path',
    tag: 'Поиск пути',
    title: 'A*',
    description: 'Комбинирует пройденный путь и оценку до цели.',
    complexity: 'O(E)',
    glyph: '⌁',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'bellman-ford',
    category: 'path',
    tag: 'Поиск пути',
    title: 'Алгоритм Беллмана — Форда',
    description: 'Находит пути даже с отрицательными ребрами и ловит циклы.',
    complexity: 'O(VE)',
    glyph: '⌁',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'floyd-warshall',
    category: 'path',
    tag: 'Поиск пути',
    title: 'Алгоритм Флойда — Уоршелла',
    description: 'Считает кратчайшие пути между всеми парами вершин.',
    complexity: 'O(V³)',
    glyph: '⌁',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'array',
    category: 'structure',
    tag: 'Структуры данных',
    title: 'Массив',
    description: 'Непрерывная память с быстрым доступом по индексу.',
    complexity: 'O(1)',
    glyph: '▦',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'stack',
    category: 'structure',
    tag: 'Структуры данных',
    title: 'Стек',
    description: 'Работает по принципу «последним пришёл — первым вышел».',
    complexity: 'O(1)',
    glyph: '▦',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'queue',
    category: 'structure',
    tag: 'Структуры данных',
    title: 'Очередь',
    description: 'Отдаёт элементы в порядке поступления.',
    complexity: 'O(1)',
    glyph: '▦',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'linked-list',
    category: 'structure',
    tag: 'Структуры данных',
    title: 'Связный список',
    description: 'Элементы связаны указателями и хранятся в разных участках памяти.',
    complexity: 'O(n)',
    glyph: '▦',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'binary-tree',
    category: 'structure',
    tag: 'Структуры данных',
    title: 'Двоичное дерево',
    description: 'Каждая вершина имеет не больше двух потомков.',
    complexity: 'O(log n)',
    glyph: '▦',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'hash-table',
    category: 'structure',
    tag: 'Структуры данных',
    title: 'Хеш-таблица',
    description: 'Преобразует ключ в индекс и хранит пары ключ — значение.',
    complexity: 'O(1)',
    glyph: '▦',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'binary-heap',
    category: 'structure',
    tag: 'Структуры данных',
    title: 'Двоичная куча',
    description: 'Дерево, где родитель всегда не больше своих детей.',
    complexity: 'O(log n)',
    glyph: '▦',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'fibonacci',
    category: 'dp',
    tag: 'Динамика',
    title: 'Числа Фибоначчи',
    description: 'Запоминает уже посчитанные значения вместо повторных вычислений.',
    complexity: 'O(n)',
    glyph: '▰',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'knapsack',
    category: 'dp',
    tag: 'Динамика',
    title: 'Задача о рюкзаке',
    description: 'Выбирает предметы с максимальной ценностью при заданном весе.',
    complexity: 'O(nW)',
    glyph: '▰',
    visualizer: 'sorting',
    code: '',
  },
  {
    id: 'edit-distance',
    category: 'dp',
    tag: 'Динамика',
    title: 'Редакционное расстояние',
    description: 'Считает минимальное число правок между двумя строками.',
    complexity: 'O(nm)',
    glyph: '▰',
    visualizer: 'sorting',
    code: '',
  },
]

export const initialCategory = categories[0].id

export function getAlgorithm(id: string | undefined): Algorithm | undefined {
  return algorithms.find((algorithm) => algorithm.id === id)
}
