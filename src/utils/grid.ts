import type { Grid, GridNode, NodeKind, Position } from '../types/grid'

export const ROWS = 23
export const COLS = 61
export const DEFAULT_START: Position = { row: 11, col: 15 }
export const DEFAULT_TARGET: Position = { row: 11, col: 45 }
export const DEFAULT_BOMB: Position = { row: 11, col: 30 }

export const keyOf = ({ row, col }: Position) => `${row}-${col}`

export const samePosition = (a: Position, b: Position) =>
  a.row === b.row && a.col === b.col

export const createGrid = (
  start = DEFAULT_START,
  target = DEFAULT_TARGET,
  bomb?: Position,
): Grid =>
  Array.from({ length: ROWS }, (_, row) =>
    Array.from({ length: COLS }, (_, col): GridNode => {
      const position = { row, col }
      const kind: NodeKind = samePosition(position, start)
        ? 'start'
        : samePosition(position, target)
          ? 'target'
          : bomb && samePosition(position, bomb)
            ? 'bomb'
            : 'empty'
      return { ...position, kind }
    }),
  )

export const copyGrid = (grid: Grid): Grid =>
  grid.map((row) => row.map((node) => ({ ...node })))

export const neighbors = (grid: Grid, position: Position): Position[] =>
  [
    { row: position.row - 1, col: position.col },
    { row: position.row, col: position.col + 1 },
    { row: position.row + 1, col: position.col },
    { row: position.row, col: position.col - 1 },
  ].filter(
    ({ row, col }) =>
      row >= 0 &&
      row < grid.length &&
      col >= 0 &&
      col < grid[0].length &&
      grid[row][col].kind !== 'wall',
  )

export const clearSearch = (grid: Grid): Grid =>
  grid.map((row) =>
    row.map((node) =>
      node.kind === 'visited' || node.kind === 'path'
        ? { ...node, kind: 'empty' }
        : { ...node },
    ),
  )

export const clearWalls = (grid: Grid): Grid =>
  grid.map((row) =>
    row.map((node) =>
      node.kind === 'wall' ? { ...node, kind: 'empty' } : node,
    ),
  )
