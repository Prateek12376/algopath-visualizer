import type { Position } from '../types/grid'
import { keyOf } from '../utils/grid'
import { allWallsExcept, cardinalSteps, insideInterior } from './shared'

type Frontier = {
  cell: Position
  parent: Position
}

export const primMaze = (
  rows: number,
  cols: number,
  protectedNodes: Position[],
): Position[] => {
  const passages = new Set<string>()
  const frontier: Frontier[] = []
  const start = { row: 1, col: 1 }

  const addFrontier = (parent: Position) => {
    for (const step of cardinalSteps) {
      const cell = { row: parent.row + step.row, col: parent.col + step.col }
      if (insideInterior(cell, rows, cols) && !passages.has(keyOf(cell))) {
        frontier.push({ cell, parent })
      }
    }
  }

  passages.add(keyOf(start))
  addFrontier(start)

  while (frontier.length) {
    const index = Math.floor(Math.random() * frontier.length)
    const [{ cell, parent }] = frontier.splice(index, 1)
    if (passages.has(keyOf(cell))) continue
    passages.add(keyOf(cell))
    passages.add(
      keyOf({
        row: (cell.row + parent.row) / 2,
        col: (cell.col + parent.col) / 2,
      }),
    )
    addFrontier(cell)
  }

  return allWallsExcept(rows, cols, protectedNodes).filter(
    (position) => !passages.has(keyOf(position)),
  )
}
