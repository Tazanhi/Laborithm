#include <iostream>
#include <queue>
#include <vector>

void bfs(const std::vector<std::vector<int>>& graph, int start) {
    std::vector<bool> marked(graph.size(), false);
    std::vector<int> edgeTo(graph.size(), -1);
    std::vector<int> distance(graph.size(), -1);
    std::queue<int> vertices;
    marked[start] = true;
    distance[start] = 0;
    vertices.push(start);
    while (!vertices.empty()) {
        int vertex = vertices.front();
        vertices.pop();
        std::cout << vertex << ' ';
        for (int neighbour : graph[vertex]) {
            if (!marked[neighbour]) {
                marked[neighbour] = true;
                edgeTo[neighbour] = vertex;
                distance[neighbour] = distance[vertex] + 1;
                vertices.push(neighbour);
            }
        }
    }
    std::cout << '\n';
}

int main() {
    const std::vector<std::vector<int>> graph{{1,2},{0,3,4},{0,5},{1},{1,5},{2,4}};
    bfs(graph, 0);
}
