export function vertices(graph) {
  return Object.keys(graph.vertices);
}

export function adjacency(graph) {
  const result = Object.fromEntries(vertices(graph).map(vertex => [vertex, []]));

  graph.edges.forEach(edge => {
    result[edge.from].push({ vertex: edge.to, edge });
    if (!graph.directed) result[edge.to].push({ vertex: edge.from, edge });
  });

  Object.values(result).forEach(items => items.sort((a, b) => a.vertex.localeCompare(b.vertex)));
  return result;
}

export function emptyState(message = "") {
  return {
    current: null,
    visited: [],
    structure: [],
    selected: [],
    considered: null,
    rejected: [],
    candidates: [],
    distances: {},
    edgeTo: {},
    components: [],
    total: 0,
    message
  };
}

export function connectedComponents(graph) {
  const adj = adjacency(graph);
  const seen = new Set();
  const result = [];

  for (const start of vertices(graph)) {
    if (seen.has(start)) continue;
    const component = [];
    const stack = [start];
    seen.add(start);

    while (stack.length) {
      const vertex = stack.pop();
      component.push(vertex);
      adj[vertex].forEach(item => {
        if (!seen.has(item.vertex)) {
          seen.add(item.vertex);
          stack.push(item.vertex);
        }
      });
    }
    result.push(component.sort());
  }
  return result;
}

export function bipartite(graph) {
  const adj = adjacency(graph);
  const color = {};

  for (const start of vertices(graph)) {
    if (color[start] !== undefined) continue;
    color[start] = 0;
    const queue = [start];

    while (queue.length) {
      const vertex = queue.shift();
      for (const item of adj[vertex]) {
        if (color[item.vertex] === undefined) {
          color[item.vertex] = 1 - color[vertex];
          queue.push(item.vertex);
        } else if (color[item.vertex] === color[vertex]) {
          return false;
        }
      }
    }
  }
  return true;
}

export function density(graph) {
  const count = vertices(graph).length;
  const maximum = graph.directed ? count * (count - 1) : count * (count - 1) / 2;
  return maximum ? graph.edges.length / maximum : 0;
}

export function displayDistance(value) {
  return Number.isFinite(value) ? value : "∞";
}
