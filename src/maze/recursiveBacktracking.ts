import type { Position } from '../types/grid'
import { keyOf } from '../utils/grid'
import {
  allWallsExcept,
  cardinalSteps,
  insideInterior,
  shuffle,
} from './shared'

export const recursiveBacktracking = (
  rows: number,
  cols: number,
  protectedNodes: Position[],
): Position[] => {
  const passages = new Set<string>()
  const start = { row: 1, col: 1 }

  const carve = (current: Position) => {
    passages.add(keyOf(current))
    for (const step of shuffle(cardinalSteps)) {
      const next = { row: current.row + step.row, col: current.col + step.col }
      if (!insideInterior(next, rows, cols) || passages.has(keyOf(next)))
        continue
      passages.add(
        keyOf({
          row: current.row + step.row / 2,
          col: current.col + step.col / 2,
        }),
      )
      carve(next)
    }
  }

  carve(start)
  return allWallsExcept(rows, cols, protectedNodes).filter(
    (position) => !passages.has(keyOf(position)),
  )
}
