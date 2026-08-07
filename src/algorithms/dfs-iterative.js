import { adjacency, emptyState } from "./utils.js";

export function iterativeDfs(graph, start, messages) {
  const adj = adjacency(graph);
  const seen = new Set();
  const discovered = new Set([start]);
  const edgeTo = {};
  const selected = [];
  const stack = [{ vertex: start, parent: null, edge: null }];
  const states = [emptyState(messages.ready())];

  while (stack.length) {
    const item = stack.pop();
    if (seen.has(item.vertex)) continue;
    seen.add(item.vertex);

    if (item.parent !== null) {
      edgeTo[item.vertex] = item.parent;
      selected.push(item.edge.id);
    }

    const added = [];
    [...adj[item.vertex]].reverse().forEach(next => {
      if (!discovered.has(next.vertex)) {
        discovered.add(next.vertex);
        edgeTo[next.vertex] = item.vertex;
        stack.push({ vertex: next.vertex, parent: item.vertex, edge: next.edge });
        added.push(next.vertex);
      }
    });

    states.push({
      ...emptyState(messages.visit(item.vertex, [...added].reverse())), current: item.vertex,
      visited: [...seen], structure: stack.map(value => value.vertex), selected: [...selected], edgeTo: { ...edgeTo }
    });
  }

  states.push({ ...emptyState(messages.completed()), visited: [...seen], selected, edgeTo });
  return states;
}
