import { emptyState, vertices } from "./utils.js";
import { UnionFind } from "./union-find.js";

export function kruskal(graph, messages) {
  const edges = [...graph.edges].sort(compare);
  const uf = new UnionFind(vertices(graph));
  const selected = [];
  const rejected = [];
  const states = [{ ...emptyState(messages.ready()), candidates: labels(edges), components: uf.components() }];
  let total = 0;

  for (let index = 0; index < edges.length; index++) {
    const edge = edges[index];
    if (uf.connected(edge.from, edge.to)) {
      rejected.push(edge.id);
      states.push({
        ...emptyState(messages.reject(edge)), selected: [...selected], rejected: [...rejected],
        considered: edge.id, candidates: labels(edges.slice(index + 1)), components: uf.components(), total
      });
      continue;
    }

    uf.union(edge.from, edge.to);
    selected.push(edge.id);
    total += edge.weight;
    states.push({
      ...emptyState(messages.acceptKruskal(edge, total)), selected: [...selected], rejected: [...rejected],
      considered: edge.id, candidates: labels(edges.slice(index + 1)), components: uf.components(), total
    });
    if (selected.length === vertices(graph).length - 1) break;
  }

  states.push({ ...emptyState(messages.completedTotal(total)), selected, rejected, components: uf.components(), total });
  return states;
}

function compare(a, b) {
  return a.weight - b.weight || a.id.localeCompare(b.id);
}

function labels(edges) {
  return edges.map(edge => `${edge.id}:${edge.weight}`);
}
