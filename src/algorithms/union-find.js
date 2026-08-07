export class UnionFind {
  constructor(items) {
    this.parent = Object.fromEntries(items.map(item => [item, item]));
    this.size = Object.fromEntries(items.map(item => [item, 1]));
  }

  find(item) {
    let root = item;
    while (root !== this.parent[root]) root = this.parent[root];
    while (item !== root) {
      const next = this.parent[item];
      this.parent[item] = root;
      item = next;
    }
    return root;
  }

  connected(a, b) {
    return this.find(a) === this.find(b);
  }

  union(a, b) {
    let rootA = this.find(a);
    let rootB = this.find(b);
    if (rootA === rootB) return false;
    if (this.size[rootA] < this.size[rootB]) [rootA, rootB] = [rootB, rootA];
    this.parent[rootB] = rootA;
    this.size[rootA] += this.size[rootB];
    return true;
  }

  components() {
    const result = {};
    Object.keys(this.parent).forEach(item => {
      const root = this.find(item);
      result[root] ??= [];
      result[root].push(item);
    });
    return Object.values(result).map(group => group.sort());
  }
}
