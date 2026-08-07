import { adjacency, emptyState, vertices } from "./utils.js";

export function prim(graph, start, messages) {
  const adj = adjacency(graph);
  const marked = new Set();
  const selected = [];
  const queue = [];
  const states = [emptyState(messages.ready())];
  let total = 0;

  function addVertex(vertex) {
    marked.add(vertex);
    adj[vertex].forEach(item => {
      if (!marked.has(item.vertex)) queue.push(item.edge);
    });
  }

  addVertex(start);
  states.push({ ...emptyState(messages.start(start)), current: start, visited: [...marked], candidates: sorted(queue), total });

  while (queue.length && selected.length < vertices(graph).length - 1) {
    queue.sort(compare);
    const edge = queue.shift();
    const fromMarked = marked.has(edge.from);
    const toMarked = marked.has(edge.to);

    if (fromMarked && toMarked) {
      states.push({
        ...emptyState(messages.reject(edge)), visited: [...marked], selected: [...selected],
        considered: edge.id, rejected: [edge.id], candidates: sorted(queue), total
      });
      continue;
    }

    const next = fromMarked ? edge.to : edge.from;
    selected.push(edge.id);
    total += edge.weight;
    addVertex(next);
    states.push({
      ...emptyState(messages.acceptPrim(edge, next, total)), current: next, visited: [...marked],
      selected: [...selected], considered: edge.id, candidates: sorted(queue), total
    });
  }

  states.push({ ...emptyState(messages.completedTotal(total)), visited: [...marked], selected, total });
  return states;
}

function compare(a, b) {
  return a.weight - b.weight || a.id.localeCompare(b.id);
}

function sorted(edges) {
  return [...edges].sort(compare).map(edge => `${edge.id}:${edge.weight}`);
}
