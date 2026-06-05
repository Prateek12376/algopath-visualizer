#include "grid.hpp"

namespace pathfinder {

SearchResult greedy_best_first(const Grid& grid, Point start, Point target) {
  using Entry = std::pair<int, Point>;
  const auto compare = [](const Entry& first, const Entry& second) {
    return first.first > second.first;
  };
  std::priority_queue<Entry, std::vector<Entry>, decltype(compare)> frontier{
      compare};
  std::unordered_set<Point, PointHash> seen{start};
  std::unordered_map<Point, Point, PointHash> previous;
  SearchResult result;
  frontier.emplace(manhattan(start, target), start);

  while (!frontier.empty()) {
    const auto current = frontier.top().second;
    frontier.pop();
    if (current == target) break;

    for (const auto next : grid.neighbors(current)) {
      if (!seen.insert(next).second) continue;
      previous[next] = current;
      result.visited.push_back(next);
      frontier.emplace(manhattan(next, target), next);
    }
  }

  result.path = reconstruct_path(previous, start, target);
  return result;
}

}  // namespace pathfinder
