import { ALGORITHM_LABELS } from '../algorithms'
import { MAZE_LABELS } from '../maze'
import type { AlgorithmKey, MazeKey, SpeedKey } from '../types/grid'
import { Dropdown } from './Dropdown'

type NavbarProps = {
  algorithm: AlgorithmKey
  darkMode: boolean
  disabled: boolean
  hasBomb: boolean
  speed: SpeedKey
  onAlgorithmChange: (algorithm: AlgorithmKey) => void
  onClearBoard: () => void
  onClearPath: () => void
  onClearWalls: () => void
  onDarkModeChange: () => void
  onMaze: (maze: MazeKey) => void
  onToggleBomb: () => void
  onSpeedChange: (speed: SpeedKey) => void
  onVisualize: () => void
}

export const Navbar = ({
  algorithm,
  darkMode,
  disabled,
  hasBomb,
  speed,
  onAlgorithmChange,
  onClearBoard,
  onClearPath,
  onClearWalls,
  onDarkModeChange,
  onMaze,
  onToggleBomb,
  onSpeedChange,
  onVisualize,
}: NavbarProps) => (
  <header className="navbar">
    <div className="brand">Pathfinding Visualizer</div>
    <nav className="nav-links" aria-label="Visualizer controls">
      <Dropdown label="Algorithms" disabled={disabled}>
        {(Object.keys(ALGORITHM_LABELS) as AlgorithmKey[]).map((key) => (
          <button
            key={key}
            onClick={() => onAlgorithmChange(key)}
            type="button"
          >
            {ALGORITHM_LABELS[key]}
          </button>
        ))}
      </Dropdown>
      <Dropdown label="Mazes & Patterns" disabled={disabled}>
        {(Object.keys(MAZE_LABELS) as MazeKey[]).map((key) => (
          <button key={key} onClick={() => onMaze(key)} type="button">
            {MAZE_LABELS[key]}
          </button>
        ))}
      </Dropdown>
      <button className="nav-action" disabled={disabled} onClick={onToggleBomb}>
        {hasBomb ? 'Remove Bomb' : 'Add Bomb'}
      </button>
      <button
        className="visualize-button"
        disabled={disabled}
        onClick={onVisualize}
      >
        Visualize {ALGORITHM_LABELS[algorithm].replace(' Algorithm', '')}!
      </button>
      <button className="nav-action" disabled={disabled} onClick={onClearBoard}>
        Clear Board
      </button>
      <button className="nav-action" disabled={disabled} onClick={onClearWalls}>
        Clear Walls
      </button>
      <button className="nav-action" disabled={disabled} onClick={onClearPath}>
        Clear Path
      </button>
      <Dropdown
        label={`Speed: ${speed[0].toUpperCase()}${speed.slice(1)}`}
        disabled={disabled}
      >
        {(['fast', 'average', 'slow'] as SpeedKey[]).map((key) => (
          <button key={key} onClick={() => onSpeedChange(key)} type="button">
            {key[0].toUpperCase()}
            {key.slice(1)}
          </button>
        ))}
      </Dropdown>
      <button className="theme-button" onClick={onDarkModeChange} type="button">
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </nav>
  </header>
)
