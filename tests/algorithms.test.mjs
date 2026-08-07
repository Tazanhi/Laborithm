import assert from "node:assert/strict";
import { bfs } from "../src/algorithms/bfs.js";
import { dijkstra } from "../src/algorithms/dijkstra.js";
import { kruskal } from "../src/algorithms/kruskal.js";
import { prim } from "../src/algorithms/prim.js";
import { getGraph } from "../src/data/graphs.js";

const messages = {
  ready: () => "ready",
  visit: () => "visit",
  start: () => "start",
  reject: () => "reject",
  acceptPrim: () => "accept",
  acceptKruskal: () => "accept",
  settle: () => "settle",
  relax: () => "relax",
  keep: () => "keep",
  completed: () => "completed",
  completedTotal: () => "completed"
};

const bfsResult = bfs(getGraph("unweighted", "tree"), "A", messages).at(-1);
assert.equal(bfsResult.visited.length, 6);
assert.equal(bfsResult.distances.D, 2);

const primResult = prim(getGraph("weightedUndirected", "weighted-small"), "A", messages).at(-1);
assert.equal(primResult.selected.length, 3);
assert.equal(primResult.total, 6);

const kruskalResult = kruskal(getGraph("weightedUndirected", "weighted-small"), messages).at(-1);
assert.equal(kruskalResult.selected.length, 3);
assert.equal(kruskalResult.total, 6);

const dijkstraResult = dijkstra(getGraph("weightedDirected", "directed-simple"), "A", messages).at(-1);
assert.equal(dijkstraResult.distances.C, 5);
assert.equal(dijkstraResult.distances.D, 4);

console.log("All algorithm tests passed.");
