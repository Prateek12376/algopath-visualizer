#include "grid.hpp"

namespace pathfinder {

std::vector<Point> recursive_backtracking_maze(int rows, int cols) {
  constexpr std::array<Point, 4> steps{
      Point{-2, 0}, Point{0, 2}, Point{2, 0}, Point{0, -2}};
  std::unordered_set<Point, PointHash> passages;

  const auto carve = [&](const auto& self, Point current) -> void {
    passages.insert(current);
    auto shuffled = steps;
    std::ranges::shuffle(shuffled, random_engine());
    for (const auto step : shuffled) {
      const Point next{current.row + step.row, current.col + step.col};
      if (!interior(next, rows, cols) || passages.contains(next)) continue;
      passages.insert(
          Point{current.row + step.row / 2, current.col + step.col / 2});
      self(self, next);
    }
  };
  carve(carve, Point{1, 1});

  std::vector<Point> walls;
  for (int row = 0; row < rows; ++row)
    for (int col = 0; col < cols; ++col)
      if (!passages.contains(Point{row, col})) walls.push_back({row, col});
  return walls;
}

}  // namespace pathfinder
