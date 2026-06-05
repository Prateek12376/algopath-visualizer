#include "grid.hpp"

namespace pathfinder {

std::vector<Point> prim_maze(int rows, int cols) {
  constexpr std::array<Point, 4> steps{
      Point{-2, 0}, Point{0, 2}, Point{2, 0}, Point{0, -2}};
  using Frontier = std::pair<Point, Point>;
  std::vector<Frontier> frontier;
  std::unordered_set<Point, PointHash> passages;

  const auto add_frontier = [&](Point parent) {
    for (const auto step : steps) {
      const Point cell{parent.row + step.row, parent.col + step.col};
      if (interior(cell, rows, cols) && !passages.contains(cell))
        frontier.emplace_back(cell, parent);
    }
  };

  passages.insert({1, 1});
  add_frontier({1, 1});
  while (!frontier.empty()) {
    std::uniform_int_distribution<std::size_t> pick(0, frontier.size() - 1);
    const auto index = pick(random_engine());
    const auto [cell, parent] = frontier[index];
    frontier.erase(frontier.begin() + static_cast<std::ptrdiff_t>(index));
    if (passages.contains(cell)) continue;
    passages.insert(cell);
    passages.insert({(cell.row + parent.row) / 2, (cell.col + parent.col) / 2});
    add_frontier(cell);
  }

  std::vector<Point> walls;
  for (int row = 0; row < rows; ++row)
    for (int col = 0; col < cols; ++col)
      if (!passages.contains(Point{row, col})) walls.push_back({row, col});
  return walls;
}

}  // namespace pathfinder
