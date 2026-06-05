import type { Position } from '../types/grid'
import { keyOf } from '../utils/grid'

export const randomMaze = (
  rows: number,
  cols: number,
  protectedNodes: Position[],
): Position[] => {
  const protectedKeys = new Set(protectedNodes.map(keyOf))
  const walls: Position[] = []
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const position = { row, col }
      if (!protectedKeys.has(keyOf(position)) && Math.random() < 0.27) {
        walls.push(position)
      }
    }
  }
  return walls
}
