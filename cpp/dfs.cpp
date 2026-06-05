#include "grid.hpp"

namespace pathfinder {

SearchResult dfs(const Grid& grid, Point start, Point target) {
  std::vector<Point> stack{start};
  std::unordered_set<Point, PointHash> seen{start};
  std::unordered_map<Point, Point, PointHash> previous;
  SearchResult result;

  while (!stack.empty()) {
    const auto current = stack.back();
    stack.pop_back();
    if (current == target) break;

    auto adjacent = grid.neighbors(current);
    std::ranges::reverse(adjacent);
    for (const auto next : adjacent) {
      if (!seen.insert(next).second) continue;
      previous[next] = current;
      result.visited.push_back(next);
      stack.push_back(next);
    }
  }

  result.path = reconstruct_path(previous, start, target);
  return result;
}

}  // namespace pathfinder
