#include "grid.hpp"

namespace pathfinder {

SearchResult bfs(const Grid& grid, Point start, Point target) {
  std::queue<Point> frontier;
  std::unordered_set<Point, PointHash> seen{start};
  std::unordered_map<Point, Point, PointHash> previous;
  SearchResult result;
  frontier.push(start);

  while (!frontier.empty()) {
    const auto current = frontier.front();
    frontier.pop();
    if (current == target) break;

    for (const auto next : grid.neighbors(current)) {
      if (!seen.insert(next).second) continue;
      previous[next] = current;
      result.visited.push_back(next);
      frontier.push(next);
    }
  }

  result.path = reconstruct_path(previous, start, target);
  return result;
}

}  // namespace pathfinder
