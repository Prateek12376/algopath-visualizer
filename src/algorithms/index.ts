import type { AlgorithmKey, Grid, Position, SearchResult } from '../types/grid'
import { bfs } from './bfs'
import { dfs } from './dfs'
import { weightedSearch } from './weighted'

export const ALGORITHM_LABELS: Record<AlgorithmKey, string> = {
  dijkstra: "Dijkstra's Algorithm",
  astar: 'A* Search',
  greedy: 'Greedy Best-first Search',
  bfs: 'Breadth-first Search',
  dfs: 'Depth-first Search',
}

export const ALGORITHM_COMPLEXITY: Record<
  AlgorithmKey,
  {
    time: string
    space: string
    optimal: string
    weighted: string
  }
> = {
  dijkstra: {
    time: 'O((V + E) log V)',
    space: 'O(V)',
    optimal: 'Optimal',
    weighted: 'Weighted',
  },
  astar: {
    time: 'O(E)',
    space: 'O(V)',
    optimal: 'Optimal',
    weighted: 'Weighted',
  },
  greedy: {
    time: 'O(E)',
    space: 'O(V)',
    optimal: 'Non-Optimal',
    weighted: 'Weighted',
  },
  bfs: {
    time: 'O(V + E)',
    space: 'O(V)',
    optimal: 'Optimal',
    weighted: 'Unweighted',
  },
  dfs: {
    time: 'O(V + E)',
    space: 'O(V)',
    optimal: 'Non-Optimal',
    weighted: 'Unweighted',
  },
}

export const runAlgorithm = (
  algorithm: AlgorithmKey,
  grid: Grid,
  start: Position,
  target: Position,
): SearchResult => {
  if (algorithm === 'bfs') return bfs(grid, start, target)
  if (algorithm === 'dfs') return dfs(grid, start, target)
  return weightedSearch(grid, start, target, algorithm)
}
