export type Position = {
  row: number
  col: number
}

export type NodeKind =
  | 'empty'
  | 'wall'
  | 'start'
  | 'target'
  | 'bomb'
  | 'visited'
  | 'path'

export type GridNode = Position & {
  kind: NodeKind
}

export type Grid = GridNode[][]

export type AlgorithmKey = 'dijkstra' | 'astar' | 'greedy' | 'bfs' | 'dfs'

export type MazeKey =
  | 'recursive-backtracking'
  | 'prim'
  | 'kruskal'
  | 'recursive-division'
  | 'recursive-division-vertical'
  | 'recursive-division-horizontal'
  | 'random'
  | 'stair'

export type SpeedKey = 'fast' | 'average' | 'slow'

export type SearchResult = {
  visited: Position[]
  path: Position[]
}

export type Statistics = {
  algorithm: string
  visitedNodes: number
  pathLength: number
  executionTime: number
  bombUsed: boolean
}
