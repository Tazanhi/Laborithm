export const groups = [
  { id: "fundamentals", modules: ["definitions", "representations"] },
  { id: "traversal", modules: ["dfsRecursive", "dfsIterative", "bfs"] },
  { id: "mst", modules: ["prim", "kruskal"] },
  { id: "shortestPaths", modules: ["dijkstra"] }
];

export const modules = {
  definitions: { kind: "definitions", graphSet: "unweighted", start: false, time: "—", space: "—" },
  representations: { kind: "representations", graphSet: "unweighted", start: false, time: "selon l’opération", space: "O(E) à O(V²)" },
  dfsRecursive: { kind: "algorithm", graphSet: "unweighted", start: true, time: "O(V + E)", space: "O(V)" },
  dfsIterative: { kind: "algorithm", graphSet: "unweighted", start: true, time: "O(V + E)", space: "O(V)" },
  bfs: { kind: "algorithm", graphSet: "unweighted", start: true, time: "O(V + E)", space: "O(V)" },
  prim: { kind: "algorithm", graphSet: "weightedUndirected", start: true, time: "O(E log E)", space: "O(E)" },
  kruskal: { kind: "algorithm", graphSet: "weightedUndirected", start: false, time: "O(E log E)", space: "O(V)" },
  dijkstra: { kind: "algorithm", graphSet: "weightedDirected", start: true, time: "O(E log V)", space: "O(V)" }
};

export const tabs = ["course", "visualization", "code", "complexity", "quiz", "revision"];
