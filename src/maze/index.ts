import type { MazeKey, Position } from '../types/grid'
import { kruskalMaze } from './kruskal'
import { primMaze } from './prim'
import { randomMaze } from './random'
import { recursiveBacktracking } from './recursiveBacktracking'
import { recursiveDivisionMaze } from './recursiveDivision'
import { stairPattern } from './stair'

export const MAZE_LABELS: Record<MazeKey, string> = {
  'recursive-backtracking': 'Recursive Backtracking',
  prim: "Prim's Maze Algorithm",
  kruskal: "Kruskal's Maze Algorithm",
  'recursive-division': 'Recursive Division',
  'recursive-division-vertical': 'Recursive Division (vertical skew)',
  'recursive-division-horizontal': 'Recursive Division (horizontal skew)',
  random: 'Basic Random Maze',
  stair: 'Simple Stair Pattern',
}

export const generateMaze = (
  maze: MazeKey,
  rows: number,
  cols: number,
  protectedNodes: Position[],
) => {
  if (maze === 'prim') return primMaze(rows, cols, protectedNodes)
  if (maze === 'kruskal') return kruskalMaze(rows, cols, protectedNodes)
  if (maze === 'recursive-division') {
    return recursiveDivisionMaze(rows, cols, protectedNodes)
  }
  if (maze === 'recursive-division-vertical') {
    return recursiveDivisionMaze(rows, cols, protectedNodes, 'vertical')
  }
  if (maze === 'recursive-division-horizontal') {
    return recursiveDivisionMaze(rows, cols, protectedNodes, 'horizontal')
  }
  if (maze === 'random') return randomMaze(rows, cols, protectedNodes)
  if (maze === 'stair') return stairPattern(rows, cols, protectedNodes)
  return recursiveBacktracking(rows, cols, protectedNodes)
}
