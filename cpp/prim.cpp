#include <iostream>
#include <queue>
#include <vector>

struct Edge { int from; int to; int weight; };
struct MinWeight { bool operator()(const Edge& a, const Edge& b) const { return a.weight > b.weight; } };

std::vector<Edge> prim(const std::vector<std::vector<Edge>>& graph, int start) {
    std::vector<bool> marked(graph.size(), false);
    std::priority_queue<Edge, std::vector<Edge>, MinWeight> queue;
    std::vector<Edge> mst;
    auto visit = [&](int vertex) {
        marked[vertex] = true;
        for (const Edge& edge : graph[vertex]) {
            int other = edge.from == vertex ? edge.to : edge.from;
            if (!marked[other]) queue.push(edge);
        }
    };
    visit(start);
    while (!queue.empty() && mst.size() + 1 < graph.size()) {
        Edge edge = queue.top();
        queue.pop();
        if (marked[edge.from] && marked[edge.to]) continue;
        mst.push_back(edge);
        if (!marked[edge.from]) visit(edge.from);
        if (!marked[edge.to]) visit(edge.to);
    }
    return mst;
}

int main() {
    std::vector<std::vector<Edge>> graph(4);
    const std::vector<Edge> edges{{0,1,1},{1,2,4},{2,3,2},{3,0,5},{1,3,3}};
    for (const Edge& edge : edges) { graph[edge.from].push_back(edge); graph[edge.to].push_back(edge); }
    int total = 0;
    for (const Edge& edge : prim(graph, 0)) { total += edge.weight; std::cout << edge.from << '-' << edge.to << ": " << edge.weight << '\n'; }
    std::cout << "total: " << total << '\n';
}
