#include "grid.hpp"

namespace pathfinder {

std::vector<Point> kruskal_maze(int rows, int cols) {
  struct Edge {
    Point first;
    Point second;
    Point between;
  };

  std::vector<Point> cells;
  std::vector<Edge> edges;
  std::unordered_map<Point, Point, PointHash> parent;
  for (int row = 1; row < rows - 1; row += 2) {
    for (int col = 1; col < cols - 1; col += 2) {
      const Point cell{row, col};
      cells.push_back(cell);
      parent[cell] = cell;
      if (row + 2 < rows - 1)
        edges.push_back({cell, {row + 2, col}, {row + 1, col}});
      if (col + 2 < cols - 1)
        edges.push_back({cell, {row, col + 2}, {row, col + 1}});
    }
  }

  const auto find = [&](const auto& self, Point point) -> Point {
    if (parent[point] == point) return point;
    return parent[point] = self(self, parent[point]);
  };

  std::ranges::shuffle(edges, random_engine());
  std::unordered_set<Point, PointHash> passages(cells.begin(), cells.end());
  for (const auto& edge : edges) {
    const auto first_root = find(find, edge.first);
    const auto second_root = find(find, edge.second);
    if (first_root == second_root) continue;
    parent[first_root] = second_root;
    passages.insert(edge.between);
  }

  std::vector<Point> walls;
  for (int row = 0; row < rows; ++row)
    for (int col = 0; col < cols; ++col)
      if (!passages.contains(Point{row, col})) walls.push_back({row, col});
  return walls;
}

}  // namespace pathfinder
