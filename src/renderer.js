const ns = "http://www.w3.org/2000/svg";

export function drawGraph(svg, graph, state) {
  svg.innerHTML = "";
  const defs = document.createElementNS(ns, "defs");
  const marker = document.createElementNS(ns, "marker");
  const path = document.createElementNS(ns, "path");
  marker.setAttribute("id", "arrow");
  marker.setAttribute("viewBox", "0 0 10 10");
  marker.setAttribute("refX", "8");
  marker.setAttribute("refY", "5");
  marker.setAttribute("markerWidth", "7");
  marker.setAttribute("markerHeight", "7");
  marker.setAttribute("orient", "auto");
  path.setAttribute("d", "M 0 0 L 10 5 L 0 10 z");
  path.setAttribute("class", "arrow");
  marker.appendChild(path);
  defs.appendChild(marker);
  svg.appendChild(defs);

  graph.edges.forEach(edge => {
    const from = graph.vertices[edge.from];
    const to = graph.vertices[edge.to];
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", from[0]);
    line.setAttribute("y1", from[1]);
    line.setAttribute("x2", to[0]);
    line.setAttribute("y2", to[1]);
    const classes = ["edge"];
    if (state.selected.includes(edge.id)) classes.push("selected");
    if (state.considered === edge.id) classes.push("considered");
    if (state.rejected.includes(edge.id)) classes.push("rejected");
    line.setAttribute("class", classes.join(" "));
    if (graph.directed) line.setAttribute("marker-end", "url(#arrow)");
    svg.appendChild(line);

    if (graph.weighted) {
      const label = document.createElementNS(ns, "text");
      label.setAttribute("x", (from[0] + to[0]) / 2);
      label.setAttribute("y", (from[1] + to[1]) / 2 - 8);
      label.setAttribute("class", "weight");
      label.textContent = edge.weight;
      svg.appendChild(label);
    }
  });

  Object.entries(graph.vertices).forEach(([vertex, position]) => {
    const circle = document.createElementNS(ns, "circle");
    const label = document.createElementNS(ns, "text");
    circle.setAttribute("cx", position[0]);
    circle.setAttribute("cy", position[1]);
    circle.setAttribute("r", "25");
    const classes = ["node"];
    if (state.visited.includes(vertex)) classes.push("visited");
    if (state.current === vertex) classes.push("current");
    circle.setAttribute("class", classes.join(" "));
    label.setAttribute("x", position[0]);
    label.setAttribute("y", position[1]);
    label.setAttribute("class", "node-label");
    label.textContent = vertex;
    svg.append(circle, label);
  });
}
