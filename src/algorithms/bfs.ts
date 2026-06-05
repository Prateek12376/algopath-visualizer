import type { Grid, Position, SearchResult } from '../types/grid'
import { keyOf, neighbors } from '../utils/grid'
import { reconstructPath } from './shared'

export const bfs = (
  grid: Grid,
  start: Position,
  target: Position,
): SearchResult => {
  const queue = [start]
  const seen = new Set([keyOf(start)])
  const previous = new Map<string, Position>()
  const visited: Position[] = []

  while (queue.length) {
    const current = queue.shift()!
    if (keyOf(current) === keyOf(target)) break

    for (const next of neighbors(grid, current)) {
      if (seen.has(keyOf(next))) continue
      seen.add(keyOf(next))
      previous.set(keyOf(next), current)
      visited.push(next)
      queue.push(next)
    }
  }

  return { visited, path: reconstructPath(previous, start, target) }
}
