import type { AlgorithmKey, Grid, Position, SearchResult } from '../types/grid'
import { keyOf, neighbors } from '../utils/grid'
import { manhattan, reconstructPath } from './shared'

export const weightedSearch = (
  grid: Grid,
  start: Position,
  target: Position,
  algorithm: Extract<AlgorithmKey, 'dijkstra' | 'astar' | 'greedy'>,
): SearchResult => {
  const frontier: Position[] = [start]
  const cost = new Map([[keyOf(start), 0]])
  const previous = new Map<string, Position>()
  const closed = new Set<string>()
  const visited: Position[] = []

  const score = (position: Position) => {
    const distance = cost.get(keyOf(position)) ?? Infinity
    if (algorithm === 'dijkstra') return distance
    if (algorithm === 'greedy') return manhattan(position, target)
    return distance + manhattan(position, target)
  }

  while (frontier.length) {
    frontier.sort((a, b) => score(a) - score(b))
    const current = frontier.shift()!
    if (closed.has(keyOf(current))) continue
    closed.add(keyOf(current))

    if (keyOf(current) === keyOf(target)) break

    for (const next of neighbors(grid, current)) {
      if (closed.has(keyOf(next))) continue
      const nextCost = (cost.get(keyOf(current)) ?? 0) + 1
      if (nextCost < (cost.get(keyOf(next)) ?? Infinity)) {
        cost.set(keyOf(next), nextCost)
        previous.set(keyOf(next), current)
        if (!frontier.some((node) => keyOf(node) === keyOf(next))) {
          visited.push(next)
          frontier.push(next)
        }
      }
    }
  }

  return { visited, path: reconstructPath(previous, start, target) }
}
