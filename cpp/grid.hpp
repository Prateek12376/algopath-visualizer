#pragma once

#include <algorithm>
#include <array>
#include <cmath>
#include <numeric>
#include <queue>
#include <random>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>

namespace pathfinder {

struct Point {
  int row{};
  int col{};

  bool operator==(const Point&) const = default;
};

struct PointHash {
  std::size_t operator()(const Point& point) const noexcept {
    return (static_cast<std::size_t>(point.row) << 32U) ^
           static_cast<std::size_t>(point.col);
  }
};

struct SearchResult {
  std::vector<Point> visited;
  std::vector<Point> path;
};

class Grid {
 public:
  Grid(int rows, int cols) : rows_(rows), cols_(cols) {}

  void add_wall(Point point) { walls_.insert(point); }
  [[nodiscard]] int rows() const { return rows_; }
  [[nodiscard]] int cols() const { return cols_; }

  [[nodiscard]] bool walkable(Point point) const {
    return point.row >= 0 && point.row < rows_ && point.col >= 0 &&
           point.col < cols_ && !walls_.contains(point);
  }

  [[nodiscard]] std::vector<Point> neighbors(Point point) const {
    constexpr std::array<Point, 4> directions{
        Point{-1, 0}, Point{0, 1}, Point{1, 0}, Point{0, -1}};
    std::vector<Point> result;
    for (const auto direction : directions) {
      Point next{point.row + direction.row, point.col + direction.col};
      if (walkable(next)) result.push_back(next);
    }
    return result;
  }

 private:
  int rows_;
  int cols_;
  std::unordered_set<Point, PointHash> walls_;
};

inline std::vector<Point> reconstruct_path(
    const std::unordered_map<Point, Point, PointHash>& previous, Point start,
    Point target) {
  std::vector<Point> path;
  for (auto current = target; !(current == start);) {
    const auto iterator = previous.find(current);
    if (iterator == previous.end()) return {};
    path.push_back(current);
    current = iterator->second;
  }
  std::ranges::reverse(path);
  return path;
}

inline int manhattan(Point first, Point second) {
  return std::abs(first.row - second.row) + std::abs(first.col - second.col);
}

inline std::mt19937& random_engine() {
  static std::mt19937 engine{std::random_device{}()};
  return engine;
}

inline bool interior(Point point, int rows, int cols) {
  return point.row > 0 && point.row < rows - 1 && point.col > 0 &&
         point.col < cols - 1;
}

}  // namespace pathfinder
