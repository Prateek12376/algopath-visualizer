import type { Position } from '../types/grid'
import { keyOf } from '../utils/grid'

type Orientation = 'horizontal' | 'vertical'
type Bias = 'balanced' | 'vertical' | 'horizontal'

const randomFrom = (values: number[]) =>
  values[Math.floor(Math.random() * values.length)]

export const recursiveDivisionMaze = (
  rows: number,
  cols: number,
  protectedNodes: Position[],
  bias: Bias = 'balanced',
): Position[] => {
  const walls = new Map<string, Position>()
  const protectedKeys = new Set(protectedNodes.map(keyOf))

  const addWall = (position: Position) => {
    if (!protectedKeys.has(keyOf(position)))
      walls.set(keyOf(position), position)
  }

  for (let row = 0; row < rows; row += 1) {
    addWall({ row, col: 0 })
    addWall({ row, col: cols - 1 })
  }
  for (let col = 0; col < cols; col += 1) {
    addWall({ row: 0, col })
    addWall({ row: rows - 1, col })
  }

  const chooseOrientation = (height: number, width: number): Orientation => {
    if (bias === 'vertical') return 'vertical'
    if (bias === 'horizontal') return 'horizontal'
    if (width > height) return 'vertical'
    if (height > width) return 'horizontal'
    return Math.random() < 0.5 ? 'horizontal' : 'vertical'
  }

  const divide = (
    top: number,
    bottom: number,
    left: number,
    right: number,
    orientation: Orientation,
  ) => {
    const height = bottom - top + 1
    const width = right - left + 1
    if (height < 3 || width < 3) return

    if (orientation === 'horizontal') {
      const candidates = Array.from(
        { length: Math.floor((bottom - top) / 2) },
        (_, index) => top + index * 2 + 1,
      )
      const passageCandidates = Array.from(
        { length: Math.floor((right - left) / 2) + 1 },
        (_, index) => left + index * 2,
      )
      if (!candidates.length || !passageCandidates.length) return
      const wallRow = randomFrom(candidates)
      const passageCol = randomFrom(passageCandidates)
      for (let col = left; col <= right; col += 1) {
        if (col !== passageCol) addWall({ row: wallRow, col })
      }
      divide(
        top,
        wallRow - 1,
        left,
        right,
        chooseOrientation(wallRow - top, width),
      )
      divide(
        wallRow + 1,
        bottom,
        left,
        right,
        chooseOrientation(bottom - wallRow, width),
      )
      return
    }

    const candidates = Array.from(
      { length: Math.floor((right - left) / 2) },
      (_, index) => left + index * 2 + 1,
    )
    const passageCandidates = Array.from(
      { length: Math.floor((bottom - top) / 2) + 1 },
      (_, index) => top + index * 2,
    )
    if (!candidates.length || !passageCandidates.length) return
    const wallCol = randomFrom(candidates)
    const passageRow = randomFrom(passageCandidates)
    for (let row = top; row <= bottom; row += 1) {
      if (row !== passageRow) addWall({ row, col: wallCol })
    }
    divide(
      top,
      bottom,
      left,
      wallCol - 1,
      chooseOrientation(height, wallCol - left),
    )
    divide(
      top,
      bottom,
      wallCol + 1,
      right,
      chooseOrientation(height, right - wallCol),
    )
  }

  divide(1, rows - 2, 1, cols - 2, chooseOrientation(rows - 2, cols - 2))
  return [...walls.values()]
}
