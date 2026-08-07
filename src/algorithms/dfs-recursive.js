import { adjacency, emptyState } from "./utils.js";

export function recursiveDfs(graph, start, messages) {
  const adj = adjacency(graph);
  const seen = new Set();
  const edgeTo = {};
  const selected = [];
  const calls = [];
  const states = [emptyState(messages.ready())];

  function visit(vertex, parent = null, incoming = null) {
    seen.add(vertex);
    calls.push(vertex);
    if (parent !== null) {
      edgeTo[vertex] = parent;
      selected.push(incoming.id);
    }

    states.push({
      ...emptyState(messages.enter(vertex)), current: vertex, visited: [...seen],
      structure: [...calls], selected: [...selected], edgeTo: { ...edgeTo }
    });

    for (const item of adj[vertex]) {
      if (!seen.has(item.vertex)) visit(item.vertex, vertex, item.edge);
    }

    calls.pop();
    states.push({
      ...emptyState(messages.leave(vertex)), current: calls.at(-1) ?? null,
      visited: [...seen], structure: [...calls], selected: [...selected], edgeTo: { ...edgeTo }
    });
  }

  visit(start);
  states.push({ ...emptyState(messages.completed()), visited: [...seen], selected, edgeTo });
  return states;
}
