import { useCallback, useEffect, useRef, useState } from 'react'
import { ALGORITHM_LABELS, runAlgorithm } from './algorithms'
import { Grid } from './components/Grid'
import { Legend } from './components/Legend'
import { Navbar } from './components/Navbar'
import { StatisticsPanel } from './components/StatisticsPanel'
import { TUTORIAL_STORAGE_KEY, TutorialModal } from './components/TutorialModal'
import { useDarkMode } from './hooks/useDarkMode'
import { generateMaze, MAZE_LABELS } from './maze'
import type {
  AlgorithmKey,
  GridNode,
  MazeKey,
  Position,
  SpeedKey,
  Statistics,
} from './types/grid'
import {
  clearSearch,
  clearWalls,
  COLS,
  copyGrid,
  createGrid,
  DEFAULT_BOMB,
  DEFAULT_START,
  DEFAULT_TARGET,
  ROWS,
} from './utils/grid'

type DrawMode = 'wall' | 'erase' | 'start' | 'target' | 'bomb' | null

const SPEED_DELAY: Record<SpeedKey, number> = {
  fast: 7,
  average: 18,
  slow: 42,
}

const wait = (duration: number) =>
  new Promise((resolve) => window.setTimeout(resolve, duration))

const EMPTY_STATS: Statistics = {
  algorithm: 'Not run yet',
  visitedNodes: 0,
  pathLength: 0,
  executionTime: 0,
  bombUsed: false,
}

function App() {
  const [grid, setGrid] = useState(createGrid)
  const [start, setStart] = useState(DEFAULT_START)
  const [target, setTarget] = useState(DEFAULT_TARGET)
  const [bomb, setBomb] = useState<Position>()
  const [algorithm, setAlgorithm] = useState<AlgorithmKey>('dijkstra')
  const [speed, setSpeed] = useState<SpeedKey>('fast')
  const [drawMode, setDrawMode] = useState<DrawMode>(null)
  const [animating, setAnimating] = useState(false)
  const [descriptor, setDescriptor] = useState(
    'Pick an algorithm and visualize it!',
  )
  const [statistics, setStatistics] = useState(EMPTY_STATS)
  const [showTutorial, setShowTutorial] = useState(
    () => localStorage.getItem(TUTORIAL_STORAGE_KEY) !== 'true',
  )
  const animationToken = useRef(0)
  const { darkMode, setDarkMode } = useDarkMode()

  const stopAnimation = useCallback(() => {
    animationToken.current += 1
    setAnimating(false)
  }, [])

  const updateNode = useCallback(
    (position: Position, kind: GridNode['kind']) => {
      setGrid((current) => {
        const next = copyGrid(current)
        next[position.row][position.col].kind = kind
        return next
      })
    },
    [],
  )

  const clearPath = useCallback(() => {
    stopAnimation()
    setGrid((current) => clearSearch(current))
    setDescriptor('Pick an algorithm and visualize it!')
  }, [stopAnimation])

  const resetBoard = useCallback(() => {  
    stopAnimation()
    setStart(DEFAULT_START)
    setTarget(DEFAULT_TARGET)
    setBomb(undefined)
    setGrid(createGrid())
    setStatistics(EMPTY_STATS)
    setDescriptor('Pick an algorithm and visualize it!')
  }, [stopAnimation])

  const removeWalls = useCallback(() => {
    stopAnimation()
    setGrid((current) => clearWalls(clearSearch(current)))
    setDescriptor('Walls cleared. Draw a new pattern or generate a maze.')
  }, [stopAnimation])

  const changeSpecialNode = useCallback(
    (
      position: Position,
      mode: Extract<DrawMode, 'start' | 'target' | 'bomb'>,
    ) => {
      if (
        (mode === 'start' &&
          position.row === target.row &&
          position.col === target.col) ||
        (mode === 'target' &&
          position.row === start.row &&
          position.col === start.col) ||
        (mode !== 'bomb' &&
          bomb &&
          position.row === bomb.row &&
          position.col === bomb.col) ||
        (mode === 'bomb' &&
          ((position.row === start.row && position.col === start.col) ||
            (position.row === target.row && position.col === target.col)))
      ) {
        return
      }

      const previous =
        mode === 'start' ? start : mode === 'target' ? target : bomb
      setGrid((current) => {
        const next = clearSearch(copyGrid(current))
        
        // Instead of relying on potentially stale state variables,
        // we loop through the absolute latest grid state and erase the old node.
        next.forEach((row) =>
          row.forEach((n) => {
            if (n.kind === mode) n.kind = 'empty'
          })
        )
        
        // Place the new special node
        next[position.row][position.col].kind = mode
        return next
      })

      // Update the mathematical coordinates
      if (mode === 'start') setStart(position)
      else if (mode === 'target') setTarget(position)
      else setBomb(position)
    },
    [bomb, start, target],
  )

  const applyDrawMode = useCallback(
    (node: GridNode, mode: DrawMode) => {
      if (!mode) return
      if (mode === 'start' || mode === 'target' || mode === 'bomb') {
        changeSpecialNode(node, mode)
        return
      }
      if (
        node.kind === 'start' ||
        node.kind === 'target' ||
        node.kind === 'bomb'
      )
        return
      updateNode(node, mode === 'wall' ? 'wall' : 'empty')
    },
    [changeSpecialNode, updateNode],
  )

  const handlePointerDown = (node: GridNode) => {
    if (animating) return
    const mode: DrawMode =
      node.kind === 'start'
        ? 'start'
        : node.kind === 'target'
          ? 'target'
          : node.kind === 'bomb'
            ? 'bomb'
            : node.kind === 'wall'
              ? 'erase'
              : 'wall'
    setDrawMode(mode)
    applyDrawMode(node, mode)
  }

  const handlePointerEnter = (node: GridNode) => {
    if (!animating && drawMode) applyDrawMode(node, drawMode)
  }

  const animatePositions = useCallback(
    async (
      positions: Position[],
      kind: Extract<GridNode['kind'], 'visited' | 'path' | 'wall'>,
      token: number,
      duration: number,
    ) => {
      for (const position of positions) {
        if (animationToken.current !== token) return false
        setGrid((current) => {
          const next = copyGrid(current)
          const node = next[position.row][position.col]
          if (
            node.kind !== 'start' &&
            node.kind !== 'target' &&
            node.kind !== 'bomb'
          )
            node.kind = kind
          return next
        })
        await wait(duration)
      }
      return true
    },
    [],
  )

  const visualize = async () => {
    const token = animationToken.current + 1
    animationToken.current = token
    setAnimating(true)
    setGrid((current) => clearSearch(current))
    await wait(0)

    const startedAt = performance.now()
    const cleanGrid = clearSearch(grid)
    const firstResult = runAlgorithm(
      algorithm,
      cleanGrid,
      start,
      bomb ?? target,
    )
    const secondResult =
      bomb && firstResult.path.length
        ? runAlgorithm(algorithm, cleanGrid, bomb, target)
        : { visited: [], path: [] }
    const result = {
      visited: [...firstResult.visited, ...secondResult.visited],
      path:
        bomb && (!firstResult.path.length || !secondResult.path.length)
          ? []
          : [...firstResult.path, ...secondResult.path],
    }
    const executionTime = performance.now() - startedAt
    setStatistics({
      algorithm: ALGORITHM_LABELS[algorithm],
      visitedNodes: result.visited.length,
      pathLength: result.path.length,
      executionTime,
      bombUsed: Boolean(bomb),
    })
    setDescriptor(`Visualizing ${ALGORITHM_LABELS[algorithm]}...`)

    const completed = await animatePositions(
      result.visited,
      'visited',
      token,
      SPEED_DELAY[speed],
    )
    if (!completed) return
    await animatePositions(result.path, 'path', token, 35)
    if (animationToken.current !== token) return
    setDescriptor(
      result.path.length
        ? `${ALGORITHM_LABELS[algorithm]} found a path of ${result.path.length} nodes.`
        : `${ALGORITHM_LABELS[algorithm]} could not reach the target.`,
    )
    setAnimating(false)
  }

  const createMaze = async (maze: MazeKey) => {
    const token = animationToken.current + 1
    animationToken.current = token
    setAnimating(true)
    setGrid((current) => clearWalls(clearSearch(current)))
    setDescriptor(`Generating ${MAZE_LABELS[maze]}...`)
    await wait(0)
    const walls = generateMaze(
      maze,
      ROWS,
      COLS,
      bomb ? [start, target, bomb] : [start, target],
    )
    await animatePositions(walls, 'wall', token, 1)
    if (animationToken.current !== token) return
    setDescriptor(
      `${MAZE_LABELS[maze]} generated. Choose an algorithm to explore it.`,
    )
    setAnimating(false)
  }

  useEffect(() => {
    const finishDrawing = () => setDrawMode(null)
    window.addEventListener('pointerup', finishDrawing)
    return () => window.removeEventListener('pointerup', finishDrawing)
  }, [])

  return (
    <main className="app">
      <Navbar
        algorithm={algorithm}
        darkMode={darkMode}
        disabled={animating}
        hasBomb={Boolean(bomb)}
        speed={speed}
        onAlgorithmChange={(next) => {
          setAlgorithm(next)
          setDescriptor(
            `${ALGORITHM_LABELS[next]} selected. Press Visualize to begin.`,
          )
        }}
        onClearBoard={resetBoard}
        onClearPath={clearPath}
        onClearWalls={removeWalls}
        onDarkModeChange={() => setDarkMode((current) => !current)}
        onMaze={createMaze}
        onToggleBomb={() => {
          if (bomb) {
            setGrid((current) => {
              const next = clearSearch(copyGrid(current))
              next[bomb.row][bomb.col].kind = 'empty'
              return next
            })
            setBomb(undefined)
            setStatistics((current) => ({ ...current, bombUsed: false }))
            setDescriptor('Bomb node removed.')
          } else {
            const bombPosition =
              DEFAULT_BOMB.row === start.row && DEFAULT_BOMB.col === start.col
                ? { row: DEFAULT_BOMB.row - 1, col: DEFAULT_BOMB.col }
                : DEFAULT_BOMB.row === target.row &&
                    DEFAULT_BOMB.col === target.col
                  ? { row: DEFAULT_BOMB.row - 1, col: DEFAULT_BOMB.col }
                  : DEFAULT_BOMB
            setGrid((current) => {
              const next = clearSearch(copyGrid(current))
              next[bombPosition.row][bombPosition.col].kind = 'bomb'
              return next
            })
            setBomb(bombPosition)
            setStatistics((current) => ({ ...current, bombUsed: true }))
            setDescriptor('Bomb node added. Algorithms will travel through it.')
          }
        }}
        onSpeedChange={setSpeed}
        onVisualize={visualize}
      />
      <section className="workspace">
        <div className="workspace-main">
          <Legend />
          <p className="descriptor">{descriptor}</p>
          <Grid
            grid={grid}
            onPointerDown={handlePointerDown}
            onPointerEnter={handlePointerEnter}
            onPointerUp={() => setDrawMode(null)}
          />
        </div>
        <StatisticsPanel algorithm={algorithm} statistics={statistics} />
      </section>
      {showTutorial && (
        <TutorialModal onComplete={() => setShowTutorial(false)} />
      )}
    </main>
  )
}

export default App
