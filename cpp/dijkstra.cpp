#include <functional>
#include <iostream>
#include <limits>
#include <queue>
#include <utility>
#include <vector>

struct DirectedEdge { int to; double weight; };

std::vector<double> dijkstra(const std::vector<std::vector<DirectedEdge>>& graph, int start) {
    const double infinity = std::numeric_limits<double>::infinity();
    std::vector<double> distTo(graph.size(), infinity);
    std::vector<int> edgeTo(graph.size(), -1);
    using Item = std::pair<double, int>;
    std::priority_queue<Item, std::vector<Item>, std::greater<Item>> queue;
    distTo[start] = 0.0;
    queue.push({0.0, start});
    while (!queue.empty()) {
        const auto [distance, vertex] = queue.top();
        queue.pop();
        if (distance != distTo[vertex]) continue;
        for (const DirectedEdge& edge : graph[vertex]) {
            double candidate = distTo[vertex] + edge.weight;
            if (candidate < distTo[edge.to]) {
                distTo[edge.to] = candidate;
                edgeTo[edge.to] = vertex;
                queue.push({candidate, edge.to});
            }
        }
    }
    return distTo;
}

int main() {
    const std::vector<std::vector<DirectedEdge>> graph{{{1,2},{2,8}},{{2,3},{3,2}},{},{{2,1}}};
    const auto distances = dijkstra(graph, 0);
    for (int vertex = 0; vertex < static_cast<int>(distances.size()); vertex++) std::cout << vertex << ": " << distances[vertex] << '\n';
}
