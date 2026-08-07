import { adjacency, emptyState, vertices } from "./utils.js";

export function bfs(graph, start, messages) {
  const adj = adjacency(graph);
  const discovered = new Set([start]);
  const visited = [];
  const queue = [start];
  const edgeTo = {};
  const distances = Object.fromEntries(vertices(graph).map(vertex => [vertex, Infinity]));
  const selected = [];
  const states = [emptyState(messages.ready())];
  distances[start] = 0;

  while (queue.length) {
    const vertex = queue.shift();
    visited.push(vertex);
    const added = [];

    for (const item of adj[vertex]) {
      if (!discovered.has(item.vertex)) {
        discovered.add(item.vertex);
        queue.push(item.vertex);
        edgeTo[item.vertex] = vertex;
        distances[item.vertex] = distances[vertex] + 1;
        selected.push(item.edge.id);
        added.push(item.vertex);
      }
    }

    states.push({
      ...emptyState(messages.visit(vertex, added)), current: vertex, visited: [...visited],
      structure: [...queue], selected: [...selected], edgeTo: { ...edgeTo }, distances: { ...distances }
    });
  }

  states.push({ ...emptyState(messages.completed()), visited, selected, edgeTo, distances });
  return states;
}
