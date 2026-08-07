export const graphSets = {
  unweighted: [
    {
      id: "chain", level: 1, directed: false, weighted: false,
      vertices: { A:[70,175], B:[230,175], C:[390,175], D:[550,175] },
      edges: [e("AB","A","B"), e("BC","B","C"), e("CD","C","D")]
    },
    {
      id: "tree", level: 2, directed: false, weighted: false,
      vertices: { A:[320,45], B:[170,135], C:[470,135], D:[80,285], E:[245,285], F:[525,285] },
      edges: [e("AB","A","B"), e("AC","A","C"), e("BD","B","D"), e("BE","B","E"), e("CF","C","F")]
    },
    {
      id: "cycles", level: 3, directed: false, weighted: false,
      vertices: { A:[90,75], B:[320,45], C:[550,85], D:[190,220], E:[450,220], F:[320,315] },
      edges: [e("AB","A","B"), e("AD","A","D"), e("BC","B","C"), e("BD","B","D"), e("CE","C","E"), e("DE","D","E"), e("DF","D","F"), e("EF","E","F")]
    },
    {
      id: "disconnected", level: 4, directed: false, weighted: false,
      vertices: { A:[65,75], B:[210,45], C:[75,225], D:[230,220], E:[390,75], F:[530,55], G:[500,220], H:[610,310] },
      edges: [e("AB","A","B"), e("AC","A","C"), e("BD","B","D"), e("CD","C","D"), e("EF","E","F"), e("EG","E","G"), e("FG","F","G")]
    },
    {
      id: "complex", level: 5, directed: false, weighted: false,
      vertices: { A:[55,80], B:[190,40], C:[345,70], D:[510,45], E:[595,165], F:[485,290], G:[320,315], H:[155,285], I:[70,190], J:[310,185] },
      edges: [e("AB","A","B"),e("AI","A","I"),e("BC","B","C"),e("BJ","B","J"),e("CD","C","D"),e("CJ","C","J"),e("DE","D","E"),e("EF","E","F"),e("FG","F","G"),e("FJ","F","J"),e("GH","G","H"),e("GJ","G","J"),e("HI","H","I"),e("HJ","H","J"),e("IJ","I","J")]
    }
  ],
  weightedUndirected: [
    {
      id: "triangle", level: 1, directed: false, weighted: true,
      vertices: { A:[150,245], B:[320,65], C:[490,245] },
      edges: [e("AB","A","B",2), e("BC","B","C",3), e("AC","A","C",6)]
    },
    {
      id: "weighted-small", level: 2, directed: false, weighted: true,
      vertices: { A:[90,175], B:[245,75], C:[400,175], D:[245,285] },
      edges: [e("AB","A","B",1), e("BC","B","C",4), e("CD","C","D",2), e("DA","D","A",5), e("BD","B","D",3)]
    },
    {
      id: "weighted-medium", level: 3, directed: false, weighted: true,
      vertices: { A:[80,175], B:[220,60], C:[400,60], D:[555,175], E:[400,295], F:[220,295] },
      edges: [e("AB","A","B",4),e("AF","A","F",2),e("BC","B","C",1),e("BF","B","F",3),e("CE","C","E",5),e("CD","C","D",2),e("DE","D","E",3),e("EF","E","F",4),e("BE","B","E",6)]
    },
    {
      id: "weighted-complex", level: 4, directed: false, weighted: true,
      vertices: { A:[60,80], B:[205,40], C:[365,70], D:[520,45], E:[595,180], F:[480,300], G:[305,320], H:[135,275], I:[70,185] },
      edges: [e("AB","A","B",4),e("AI","A","I",2),e("BC","B","C",1),e("BH","B","H",5),e("CH","C","H",3),e("CD","C","D",6),e("CG","C","G",2),e("DE","D","E",1),e("DF","D","F",4),e("EF","E","F",3),e("FG","F","G",2),e("GH","G","H",4),e("HI","H","I",1),e("IG","I","G",7)]
    }
  ],
  weightedDirected: [
    {
      id: "directed-simple", level: 1, directed: true, weighted: true,
      vertices: { A:[70,175], B:[240,80], C:[410,175], D:[240,285] },
      edges: [e("AB","A","B",2), e("AC","A","C",8), e("BC","B","C",3), e("BD","B","D",2), e("DC","D","C",1)]
    },
    {
      id: "directed-medium", level: 2, directed: true, weighted: true,
      vertices: { A:[60,175], B:[205,65], C:[370,65], D:[540,175], E:[370,285], F:[205,285] },
      edges: [e("AB","A","B",4),e("AF","A","F",2),e("BC","B","C",2),e("BF","B","F",1),e("FC","F","C",5),e("FE","F","E",4),e("CE","C","E",1),e("CD","C","D",3),e("ED","E","D",2)]
    },
    {
      id: "directed-complex", level: 3, directed: true, weighted: true,
      vertices: { A:[45,180], B:[170,65], C:[330,45], D:[500,70], E:[605,185], F:[500,300], G:[325,315], H:[160,290] },
      edges: [e("AB","A","B",3),e("AH","A","H",7),e("BC","B","C",4),e("BH","B","H",2),e("CG","C","G",3),e("CD","C","D",2),e("DE","D","E",5),e("DG","D","G",1),e("EF","E","F",1),e("GF","G","F",2),e("HG","H","G",4),e("HC","H","C",6)]
    }
  ]
};

function e(id, from, to, weight = null) {
  return { id, from, to, weight };
}

export function getGraphs(setId) {
  return graphSets[setId] ?? graphSets.unweighted;
}

export function getGraph(setId, graphId) {
  const graphs = getGraphs(setId);
  return graphs.find(graph => graph.id === graphId) ?? graphs[0];
}
