import { useState } from 'react'

const steps = [
  {
    title: 'Welcome to Pathfinding Visualizer!',
    description:
      'This short tutorial walks through the grid controls and visualization tools. You can skip it at any time.',
  },
  {
    title: 'Move Around the Grid',
    description:
      'Drag the start triangle or target circle to choose a new route. The grid updates as you draw and move nodes.',
  },
  {
    title: 'Create Walls',
    description:
      'Click and drag across empty cells to add walls. Drag across existing walls to erase them and shape your own obstacle course.',
  },
  {
    title: 'Generate Mazes and Patterns',
    description:
      'Open Mazes & Patterns to animate a generated maze, recursive division layout, random wall board, or stair pattern.',
  },
  {
    title: 'Add a Bomb Checkpoint',
    description:
      'Select Add Bomb to place a draggable checkpoint. When present, every algorithm must travel from Start to Bomb and then Bomb to Target.',
  },
  {
    title: 'Choose an Algorithm',
    description:
      'Open Algorithms to select BFS, DFS, Dijkstra, A*, or Greedy Best-first Search. The statistics card shows educational complexity details.',
  },
  {
    title: 'Visualize the Search',
    description:
      'Press Visualize to watch visited nodes animate before the final path appears. Use the speed menu and clear controls to experiment again.',
  },
]

export const TUTORIAL_STORAGE_KEY = 'pathfinder-tutorial-complete'

export const TutorialModal = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0)
  const current = steps[step]
  const isLastStep = step === steps.length - 1

  const completeTutorial = () => {
    localStorage.setItem(TUTORIAL_STORAGE_KEY, 'true')
    onComplete()
  }

  return (
    <div className="tutorial-overlay">
      <section
        aria-describedby="tutorial-description"
        aria-labelledby="tutorial-title"
        aria-modal="true"
        className="tutorial-modal"
        role="dialog"
      >
        <div className="tutorial-counter">
          {step + 1}/{steps.length}
        </div>
        <div className="tutorial-mark" aria-hidden="true">
          {step + 1}
        </div>
        <h2 id="tutorial-title">{current.title}</h2>
        <p id="tutorial-description">{current.description}</p>
        <div className="tutorial-actions">
          <button
            className="tutorial-secondary"
            disabled={step === 0}
            onClick={() => setStep((currentStep) => currentStep - 1)}
            type="button"
          >
            Previous
          </button>
          <button
            className="tutorial-secondary"
            onClick={completeTutorial}
            type="button"
          >
            Skip Tutorial
          </button>
          <button
            className="tutorial-primary"
            onClick={() =>
              isLastStep
                ? completeTutorial()
                : setStep((currentStep) => currentStep + 1)
            }
            type="button"
          >
            {isLastStep ? 'Start Exploring' : 'Next'}
          </button>
        </div>
      </section>
    </div>
  )
}
