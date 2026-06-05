import type { Grid as GridType, GridNode } from '../types/grid'
import { Node } from './Node'

type GridProps = {
  grid: GridType
  onPointerDown: (node: GridNode) => void
  onPointerEnter: (node: GridNode) => void
  onPointerUp: () => void
}

export const Grid = ({
  grid,
  onPointerDown,
  onPointerEnter,
  onPointerUp,
}: GridProps) => (
  <div className="board-shell">
    <div
      className="board"
      onPointerLeave={onPointerUp}
      onPointerUp={onPointerUp}
      role="grid"
    >
      {grid.flat().map((node) => (
        <Node
          key={`${node.row}-${node.col}`}
          node={node}
          onPointerDown={onPointerDown}
          onPointerEnter={onPointerEnter}
        />
      ))}
    </div>
  </div>
)
