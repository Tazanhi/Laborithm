#include <iostream>
#include <vector>

void dfsRecursive(const std::vector<std::vector<int>>& graph, int vertex, std::vector<bool>& marked, std::vector<int>& edgeTo) {
    marked[vertex] = true;
    std::cout << vertex << ' ';
    for (int neighbour : graph[vertex]) {
        if (!marked[neighbour]) {
            edgeTo[neighbour] = vertex;
            dfsRecursive(graph, neighbour, marked, edgeTo);
        }
    }
}

int main() {
    const std::vector<std::vector<int>> graph{{1,2},{0,3,4},{0,5},{1},{1,5},{2,4}};
    std::vector<bool> marked(graph.size(), false);
    std::vector<int> edgeTo(graph.size(), -1);
    dfsRecursive(graph, 0, marked, edgeTo);
    std::cout << '\n';
}
