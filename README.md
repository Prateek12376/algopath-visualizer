# Pathfinding Visualizer

Demo Link :  https://algopath-visualizer.vercel.app/

A modern rebuild of the original Pathfinding Visualizer using React 19,
TypeScript, Vite, and Tailwind CSS. The familiar workflow remains intact: choose
an algorithm, draw walls or generate a maze, press **Visualize**, and watch the
search explore the grid before drawing the resulting path.

## Features

- BFS, DFS, Dijkstra, A\*, and Greedy Best-first Search
- Optional bomb checkpoint for Start -> Bomb -> Target routes
- Recursive Backtracking, Prim, Kruskal, Recursive Division, random, and stair
  maze generation
- Click-and-drag wall drawing and erasing
- Draggable start and target nodes
- Fast, average, and slow visualization speeds
- Statistics and compact complexity details for each pathfinding algorithm
- Responsive layout and persisted dark mode
- First-visit onboarding tutorial with persisted completion
- C++20 implementations of every requested algorithm

## Setup

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

Quality checks:

```bash
npm run lint
npm run format:check
npm run build
```

## Implementation Walkthrough

1. **Create the Vite React TypeScript project**  
   `package.json`, `vite.config.ts`, and the TypeScript configuration establish a
   React 19 Vite application.

2. **Configure Tailwind**  
   Tailwind is registered through `@tailwindcss/vite` and imported from
   `src/styles.css`. The stylesheet keeps the original visualizer layout while
   using a cleaner palette, spacing, and responsive rules.

3. **Build the grid component**  
   `src/components/Grid.tsx` renders the fixed pathfinding board and delegates
   pointer interactions to the application controller.

4. **Build the node component**  
   `src/components/Node.tsx` renders individual cells. Node classes drive the
   original-style visited, wall, and shortest-path animations.

5. **Implement the visualization engine**  
   `src/App.tsx` manages drawing, dragging endpoints, clearing state, animation
   timing, cancellation, descriptors, and statistics.

6. **Add pathfinding algorithms**  
   `src/algorithms/` contains browser-ready TypeScript implementations of BFS,
   DFS, Dijkstra, A\*, and Greedy Best-first Search.

7. **Add maze generation algorithms**  
   `src/maze/` contains Recursive Backtracking, Prim, and Kruskal generators.

8. **Add the statistics panel**  
   `src/components/StatisticsPanel.tsx` shows the selected algorithm, visited
   node count, path length, and measured execution time.

9. **Add dark mode**  
   `src/hooks/useDarkMode.ts` persists the selected theme in local storage.

10. **Final polish**  
    `src/styles.css` adds the recognizable navigation bar, legend, responsive
    grid overflow, improved controls, animations, and dark palette.

## Folder Structure

```text
.
├── cpp/
│   ├── astar.cpp
│   ├── bfs.cpp
│   ├── dfs.cpp
│   ├── dijkstra.cpp
│   ├── greedy.cpp
│   ├── grid.hpp
│   ├── kruskal_maze.cpp
│   ├── prim_maze.cpp
│   └── recursive_backtracking.cpp
├── public/assets/
├── src/
│   ├── algorithms/
│   ├── components/
│   ├── hooks/
│   ├── maze/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.ts
```

## C++20 Notes

The `cpp/` directory contains native C++20 versions of all requested algorithms
using STL containers, ranges, priority queues, hash sets, and disjoint-set logic.
Browsers cannot execute `.cpp` source directly, so the interactive Vite UI uses
equivalent TypeScript runtime implementations. The C++ files are ready to serve
as a native reference layer or as inputs for a later WebAssembly build.

Example native compilation check:

```bash
g++ -std=c++20 -c cpp/*.cpp
```

The included `.vscode/` configuration sets VS Code C/C++ IntelliSense to C++20
with the MinGW compiler at `C:/mingw64/bin/g++.exe`. This is required for C++20
STL APIs such as `contains()` and `std::ranges`.

## File Guide

| File                                 | Purpose                                        |
| ------------------------------------ | ---------------------------------------------- |
| `src/App.tsx`                        | Main visualizer state and animation engine     |
| `src/components/Navbar.tsx`          | Original-style controls and menus              |
| `src/components/Grid.tsx`            | Grid renderer                                  |
| `src/components/Node.tsx`            | Interactive cell renderer                      |
| `src/components/Legend.tsx`          | Familiar visualizer legend                     |
| `src/components/StatisticsPanel.tsx` | Requested performance statistics               |
| `src/algorithms/index.ts`            | Browser algorithm dispatcher                   |
| `src/maze/index.ts`                  | Browser maze dispatcher                        |
| `src/hooks/useDarkMode.ts`           | Persisted theme handling                       |
| `src/styles.css`                     | Tailwind import, visual design, and animations |
| `cpp/grid.hpp`                       | Shared modern C++ grid model and helpers       |
