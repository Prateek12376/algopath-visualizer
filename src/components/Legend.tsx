const entries = [
  ['start', 'Start Node'],
  ['target', 'Target Node'],
  ['bomb', 'Bomb Node'],
  ['empty', 'Unvisited Node'],
  ['visited', 'Visited Nodes'],
  ['path', 'Shortest-path Node'],
  ['wall', 'Wall Node'],
]

export const Legend = () => (
  <div className="legend" aria-label="Node legend">
    {entries.map(([kind, label]) => (
      <div className="legend-item" key={kind}>
        <span className={`legend-node node-${kind}`} />
        <span>{label}</span>
      </div>
    ))}
  </div>
)
