import type { Grid, Position, SearchResult } from '../types/grid'
import { keyOf } from '../utils/grid'

export const reconstructPath = (
  previous: Map<string, Position>,
  start: Position,
  target: Position,
): Position[] => {
  const path: Position[] = []
  let current: Position | undefined = target

  while (current && keyOf(current) !== keyOf(start)) {
    path.unshift(current)
    current = previous.get(keyOf(current))
  }

  return current ? path : []
}

export const emptyResult = (): SearchResult => ({ visited: [], path: [] })

export const manhattan = (a: Position, b: Position) =>
  Math.abs(a.row - b.row) + Math.abs(a.col - b.col)

export const isBlocked = (grid: Grid, position: Position) =>
  grid[position.row][position.col].kind === 'wall'
