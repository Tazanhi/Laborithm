#include <iostream>
#include <stack>
#include <vector>

void dfsIterative(const std::vector<std::vector<int>>& graph, int start) {
    std::vector<bool> marked(graph.size(), false);
    std::stack<int> vertices;
    vertices.push(start);
    while (!vertices.empty()) {
        int vertex = vertices.top();
        vertices.pop();
        if (marked[vertex]) continue;
        marked[vertex] = true;
        std::cout << vertex << ' ';
        for (auto it = graph[vertex].rbegin(); it != graph[vertex].rend(); ++it) {
            if (!marked[*it]) vertices.push(*it);
        }
    }
}

int main() {
    const std::vector<std::vector<int>> graph{{1,2},{0,3,4},{0,5},{1},{1,5},{2,4}};
    dfsIterative(graph, 0);
    std::cout << '\n';
}
