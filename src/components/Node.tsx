import type { GridNode } from '../types/grid'

type NodeProps = {
  node: GridNode
  onPointerDown: (node: GridNode) => void
  onPointerEnter: (node: GridNode) => void
}

export const Node = ({ node, onPointerDown, onPointerEnter }: NodeProps) => (
  <button
    aria-label={`${node.kind} node at row ${node.row + 1}, column ${node.col + 1}`}
    className={`grid-node node-${node.kind}`}
    onPointerDown={() => onPointerDown(node)}
    onPointerEnter={() => onPointerEnter(node)}
    type="button"
  />
)
