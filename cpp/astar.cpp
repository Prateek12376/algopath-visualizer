#include "grid.hpp"

namespace pathfinder {

SearchResult astar(const Grid& grid, Point start, Point target) {
  using Entry = std::pair<int, Point>;
  const auto compare = [](const Entry& first, const Entry& second) {
    return first.first > second.first;
  };
  std::priority_queue<Entry, std::vector<Entry>, decltype(compare)> frontier{
      compare};
  std::unordered_map<Point, int, PointHash> cost{{start, 0}};
  std::unordered_map<Point, Point, PointHash> previous;
  std::unordered_set<Point, PointHash> closed;
  SearchResult result;
  frontier.emplace(0, start);

  while (!frontier.empty()) {
    const auto current = frontier.top().second;
    frontier.pop();
    if (!closed.insert(current).second) continue;
    if (current == target) break;

    for (const auto next : grid.neighbors(current)) {
      const auto candidate = cost[current] + 1;
      if (!cost.contains(next) || candidate < cost[next]) {
        cost[next] = candidate;
        previous[next] = current;
        result.visited.push_back(next);
        frontier.emplace(candidate + manhattan(next, target), next);
      }
    }
  }

  result.path = reconstruct_path(previous, start, target);
  return result;
}

}  // namespace pathfinder
