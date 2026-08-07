export const quizzes = {
  definitions: {
    answer: "path",
    code: ["Graph graph;", "graph.vertexCount = 4;", "graph.edges.push_back({0, 1});", "int result = degree(graph, 0);"],
    steps: ["identifyVertices", "identifyEdges", "determineDirection", "determineWeights", "classifyGraph"]
  },
  representations: {
    answer: "matrix",
    code: ["AdjacencyList graph(vertexCount);", "for (const auto& [from, to] : edges) {", "graph[from].push_back(to);", "graph[to].push_back(from);", "}"],
    steps: ["readV", "readE", "createStorage", "insertEdges", "verify"]
  },
  dfsRecursive: {
    answer: "callStack",
    code: ["marked[vertex] = true;", "for (int neighbour : graph[vertex]) {", "if (!marked[neighbour]) {", "edgeTo[neighbour] = vertex;", "dfsRecursive(graph, neighbour, marked, edgeTo);", "}"],
    steps: ["createMarked", "markVertex", "iterateNeighbours", "storePredecessor", "recursiveCall", "backtrack"]
  },
  dfsIterative: {
    answer: "stack",
    code: ["std::stack<int> vertices;", "vertices.push(start);", "while (!vertices.empty()) {", "int vertex = vertices.top();", "vertices.pop();", "marked[vertex] = true;", "}"],
    steps: ["createMarked", "createStack", "pushStart", "popVertex", "markVertex", "pushNeighbours"]
  },
  bfs: {
    answer: "level",
    code: ["std::queue<int> vertices;", "marked[start] = true;", "vertices.push(start);", "while (!vertices.empty()) {", "int vertex = vertices.front();", "vertices.pop();", "}"],
    steps: ["createMarked", "createQueue", "markStart", "enqueueStart", "dequeue", "enqueueNeighbours"]
  },
  prim: {
    answer: "frontier",
    code: ["visit(start);", "while (!queue.empty()) {", "Edge edge = queue.top();", "queue.pop();", "if (marked[first] && marked[second]) continue;", "mst.push_back(edge);", "}"],
    steps: ["chooseStart", "markStartPrim", "insertFrontier", "removeMinimum", "rejectCycle", "addVertex"]
  },
  kruskal: {
    answer: "sort",
    code: ["std::sort(edges.begin(), edges.end());", "UnionFind unionFind(vertexCount);", "for (const Edge& edge : edges) {", "if (!unionFind.connected(edge.from, edge.to)) {", "unionFind.unite(edge.from, edge.to);", "mst.push_back(edge);", "}"],
    steps: ["singleTrees", "sortEdges", "takeEdge", "testComponents", "unionComponents", "stopVMinusOne"]
  },
  dijkstra: {
    answer: "positive",
    code: ["distTo[start] = 0.0;", "queue.push({0.0, start});", "while (!queue.empty()) {", "int vertex = queue.top().second;", "queue.pop();", "double candidate = distTo[vertex] + edge.weight;", "if (candidate < distTo[target]) {", "distTo[target] = candidate;", "}"],
    steps: ["infinity", "startZero", "insertStart", "extractMin", "relaxEdges", "updatePriority"]
  }
};
