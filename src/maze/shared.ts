import type { Position } from '../types/grid'
import { keyOf } from '../utils/grid'

export const shuffle = <T>(values: T[]): T[] => {
  const result = [...values]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }
  return result
}

export const cardinalSteps = [
  { row: -2, col: 0 },
  { row: 0, col: 2 },
  { row: 2, col: 0 },
  { row: 0, col: -2 },
]

export const insideInterior = (
  position: Position,
  rows: number,
  cols: number,
) =>
  position.row > 0 &&
  position.row < rows - 1 &&
  position.col > 0 &&
  position.col < cols - 1

export const allWallsExcept = (
  rows: number,
  cols: number,
  protectedNodes: Position[],
): Position[] => {
  const protectedKeys = new Set(protectedNodes.map(keyOf))
  const walls: Position[] = []
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (!protectedKeys.has(keyOf({ row, col }))) walls.push({ row, col })
    }
  }
  return walls
}
