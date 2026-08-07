#include <iostream>
#include <utility>
#include <vector>

struct Graph {
    int vertexCount;
    std::vector<std::pair<int, int>> edges;
};

int degree(const Graph& graph, int vertex) {
    int result = 0;
    for (const auto& [from, to] : graph.edges) {
        if (from == vertex || to == vertex) result++;
    }
    return result;
}

int main() {
    Graph graph{4, {{0, 1}, {0, 2}, {1, 2}, {2, 3}}};
    for (int vertex = 0; vertex < graph.vertexCount; vertex++) {
        std::cout << vertex << ": " << degree(graph, vertex) << '\n';
    }
}
