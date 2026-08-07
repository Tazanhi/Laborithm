#include <iostream>
#include <utility>
#include <vector>

using Edge = std::pair<int, int>;
using AdjacencyList = std::vector<std::vector<int>>;

AdjacencyList createAdjacencyList(int vertexCount, const std::vector<Edge>& edges) {
    AdjacencyList graph(vertexCount);
    for (const auto& [from, to] : edges) {
        graph[from].push_back(to);
        graph[to].push_back(from);
    }
    return graph;
}

int main() {
    const auto graph = createAdjacencyList(4, {{0, 1}, {0, 2}, {1, 3}, {2, 3}});
    for (int vertex = 0; vertex < static_cast<int>(graph.size()); vertex++) {
        std::cout << vertex << ": ";
        for (int neighbour : graph[vertex]) std::cout << neighbour << ' ';
        std::cout << '\n';
    }
}
