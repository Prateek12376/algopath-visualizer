import type { Position } from '../types/grid'
import { keyOf } from '../utils/grid'

export const stairPattern = (
  rows: number,
  cols: number,
  protectedNodes: Position[],
): Position[] => {
  const protectedKeys = new Set(protectedNodes.map(keyOf))
  const walls: Position[] = []
  let row = rows - 2
  let direction = -1

  for (let col = 2; col < cols - 2; col += 1) {
    const position = { row, col }
    if (!protectedKeys.has(keyOf(position))) walls.push(position)
    if (row === 1) direction = 1
    if (row === rows - 2) direction = -1
    row += direction
  }

  return walls
}
