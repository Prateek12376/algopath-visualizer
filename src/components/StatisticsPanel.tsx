import { ALGORITHM_COMPLEXITY } from '../algorithms'
import type { AlgorithmKey, Statistics } from '../types/grid'

export const StatisticsPanel = ({
  algorithm,
  statistics,
}: {
  algorithm: AlgorithmKey
  statistics: Statistics
}) => (
  <aside className="statistics-panel">
    <h2>Statistics</h2>
    <dl>
      <div>
        <dt>Algorithm</dt>
        <dd>{statistics.algorithm}</dd>
      </div>
      <div>
        <dt>Nodes Visited</dt>
        <dd>{statistics.visitedNodes}</dd>
      </div>
      <div>
        <dt>Path Length</dt>
        <dd>{statistics.pathLength}</dd>
      </div>
      <div>
        <dt>Execution Time</dt>
        <dd>{statistics.executionTime.toFixed(2)} ms</dd>
      </div>
      <div>
        <dt>Bomb Used</dt>
        <dd>{statistics.bombUsed ? 'Yes' : 'No'}</dd>
      </div>
    </dl>
    <h2 className="complexity-heading">Complexity</h2>
    <dl>
      <div>
        <dt>Time</dt>
        <dd>{ALGORITHM_COMPLEXITY[algorithm].time}</dd>
      </div>
      <div>
        <dt>Space</dt>
        <dd>{ALGORITHM_COMPLEXITY[algorithm].space}</dd>
      </div>
      <div>
        <dt>Path</dt>
        <dd>{ALGORITHM_COMPLEXITY[algorithm].optimal}</dd>
      </div>
      <div>
        <dt>Graph</dt>
        <dd>{ALGORITHM_COMPLEXITY[algorithm].weighted}</dd>
      </div>
    </dl>
  </aside>
)
