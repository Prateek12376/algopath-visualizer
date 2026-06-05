import type { Position } from '../types/grid'
import { keyOf } from '../utils/grid'
import { allWallsExcept, shuffle } from './shared'

type Edge = {
  first: Position
  second: Position
  between: Position
}

export const kruskalMaze = (
  rows: number,
  cols: number,
  protectedNodes: Position[],
): Position[] => {
  const cells: Position[] = []
  const edges: Edge[] = []
  const parent = new Map<string, string>()

  for (let row = 1; row < rows - 1; row += 2) {
    for (let col = 1; col < cols - 1; col += 2) {
      const cell = { row, col }
      cells.push(cell)
      parent.set(keyOf(cell), keyOf(cell))
      if (row + 2 < rows - 1) {
        edges.push({
          first: cell,
          second: { row: row + 2, col },
          between: { row: row + 1, col },
        })
      }
      if (col + 2 < cols - 1) {
        edges.push({
          first: cell,
          second: { row, col: col + 2 },
          between: { row, col: col + 1 },
        })
      }
    }
  }

  const find = (value: string): string => {
    const root = parent.get(value)!
    if (root === value) return value
    const compressed = find(root)
    parent.set(value, compressed)
    return compressed
  }

  const passages = new Set(cells.map(keyOf))
  for (const edge of shuffle(edges)) {
    const firstRoot = find(keyOf(edge.first))
    const secondRoot = find(keyOf(edge.second))
    if (firstRoot === secondRoot) continue
    parent.set(firstRoot, secondRoot)
    passages.add(keyOf(edge.between))
  }

  return allWallsExcept(rows, cols, protectedNodes).filter(
    (position) => !passages.has(keyOf(position)),
  )
}
