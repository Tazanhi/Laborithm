import { adjacency, emptyState, vertices } from "./utils.js";

export function dijkstra(graph, start, messages) {
  const adj = adjacency(graph);
  const distances = Object.fromEntries(vertices(graph).map(vertex => [vertex, Infinity]));
  const edgeTo = {};
  const settled = new Set();
  const queue = [{ vertex: start, distance: 0 }];
  const states = [emptyState(messages.ready())];
  distances[start] = 0;

  while (queue.length) {
    queue.sort((a, b) => a.distance - b.distance || a.vertex.localeCompare(b.vertex));
    const item = queue.shift();
    if (settled.has(item.vertex) || item.distance !== distances[item.vertex]) continue;
    settled.add(item.vertex);

    states.push({
      ...emptyState(messages.settle(item.vertex, item.distance)), current: item.vertex,
      visited: [...settled], structure: queue.map(value => `${value.vertex}:${value.distance}`),
      distances: { ...distances }, edgeTo: { ...edgeTo }, selected: Object.values(edgeTo)
    });

    for (const next of adj[item.vertex]) {
      const candidate = distances[item.vertex] + next.edge.weight;
      const old = distances[next.vertex];
      if (candidate < old) {
        distances[next.vertex] = candidate;
        edgeTo[next.vertex] = next.edge.id;
        queue.push({ vertex: next.vertex, distance: candidate });
        states.push({
          ...emptyState(messages.relax(next.edge, old, candidate)), current: item.vertex,
          visited: [...settled], structure: sortedQueue(queue), distances: { ...distances },
          edgeTo: { ...edgeTo }, selected: Object.values(edgeTo), considered: next.edge.id
        });
      } else {
        states.push({
          ...emptyState(messages.keep(next.edge, old, candidate)), current: item.vertex,
          visited: [...settled], structure: sortedQueue(queue), distances: { ...distances },
          edgeTo: { ...edgeTo }, selected: Object.values(edgeTo), considered: next.edge.id, rejected: [next.edge.id]
        });
      }
    }
  }

  states.push({ ...emptyState(messages.completed()), visited: [...settled], distances, edgeTo, selected: Object.values(edgeTo) });
  return states;
}

function sortedQueue(queue) {
  return [...queue].sort((a, b) => a.distance - b.distance).map(item => `${item.vertex}:${item.distance}`);
}
