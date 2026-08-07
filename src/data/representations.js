import { adjacency, vertices } from "../algorithms/utils.js";

export function edgeList(graph) {
  return [vertices(graph).length, graph.edges.length, ...graph.edges.flatMap(edge => [edge.from, edge.to])];
}

export function nodeList(graph) {
  const adj = adjacency(graph);
  const result = [vertices(graph).length, graph.edges.length];
  vertices(graph).forEach(vertex => {
    const neighbours = adj[vertex].map(item => item.vertex);
    result.push(neighbours.length, ...neighbours);
  });
  return result;
}

export function adjacencyList(graph) {
  const adj = adjacency(graph);
  return Object.fromEntries(Object.entries(adj).map(([vertex, items]) => [
    vertex,
    items.map(item => graph.weighted ? `${item.vertex}(${item.edge.weight})` : item.vertex)
  ]));
}

export function adjacencyMatrix(graph) {
  const names = vertices(graph);
  const index = Object.fromEntries(names.map((name, position) => [name, position]));
  const matrix = Array.from({ length: names.length }, () => Array(names.length).fill(0));

  graph.edges.forEach(edge => {
    matrix[index[edge.from]][index[edge.to]] = graph.weighted ? edge.weight : 1;
    if (!graph.directed) matrix[index[edge.to]][index[edge.from]] = graph.weighted ? edge.weight : 1;
  });
  return { names, matrix };
}

export const representationComplexities = [
  { id: "edgeList", memory: "O(E)", add: "O(1)", test: "O(E)", neighbours: "O(E)" },
  { id: "adjacencyMatrix", memory: "O(V²)", add: "O(1)", test: "O(1)", neighbours: "O(V)" },
  { id: "adjacencyList", memory: "O(V + E)", add: "O(1)", test: "O(deg(v))", neighbours: "O(deg(v))" }
];
