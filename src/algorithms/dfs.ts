import type { Grid, Position, SearchResult } from '../types/grid'
import { keyOf, neighbors } from '../utils/grid'
import { reconstructPath } from './shared'

export const dfs = (
  grid: Grid,
  start: Position,
  target: Position,
): SearchResult => {
  const stack = [start]
  const seen = new Set([keyOf(start)])
  const previous = new Map<string, Position>()
  const visited: Position[] = []

  while (stack.length) {
    const current = stack.pop()!
    if (keyOf(current) === keyOf(target)) break

    for (const next of neighbors(grid, current).reverse()) {
      if (seen.has(keyOf(next))) continue
      seen.add(keyOf(next))
      previous.set(keyOf(next), current)
      visited.push(next)
      stack.push(next)
    }
  }

  return { visited, path: reconstructPath(previous, start, target) }
}
