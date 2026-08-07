#include <algorithm>
#include <iostream>
#include <numeric>
#include <tuple>
#include <vector>

struct Edge { int from; int to; int weight; bool operator<(const Edge& other) const { return std::tie(weight,from,to) < std::tie(other.weight,other.from,other.to); } };

class UnionFind {
public:
    explicit UnionFind(int count) : parent(count), size(count, 1) { std::iota(parent.begin(), parent.end(), 0); }
    int find(int vertex) { while (vertex != parent[vertex]) { parent[vertex] = parent[parent[vertex]]; vertex = parent[vertex]; } return vertex; }
    bool connected(int a, int b) { return find(a) == find(b); }
    void unite(int a, int b) { int ra=find(a), rb=find(b); if (ra==rb) return; if (size[ra]<size[rb]) std::swap(ra,rb); parent[rb]=ra; size[ra]+=size[rb]; }
private:
    std::vector<int> parent;
    std::vector<int> size;
};

std::vector<Edge> kruskal(int vertexCount, std::vector<Edge> edges) {
    std::sort(edges.begin(), edges.end());
    UnionFind uf(vertexCount);
    std::vector<Edge> mst;
    for (const Edge& edge : edges) {
        if (!uf.connected(edge.from, edge.to)) { uf.unite(edge.from, edge.to); mst.push_back(edge); }
        if (mst.size() == static_cast<std::size_t>(vertexCount - 1)) break;
    }
    return mst;
}

int main() {
    std::vector<Edge> edges{{0,1,1},{1,2,4},{2,3,2},{3,0,5},{1,3,3}};
    int total = 0;
    for (const Edge& edge : kruskal(4, edges)) { total += edge.weight; std::cout << edge.from << '-' << edge.to << ": " << edge.weight << '\n'; }
    std::cout << "total: " << total << '\n';
}
