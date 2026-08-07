export const categories = [
  { id: "graphs", icon: "⌘", enabled: true },
  { id: "trees", icon: "⌑", enabled: false },
  { id: "sorts", icon: "⇅", enabled: false },
  { id: "search", icon: "⌕", enabled: false }
];

export const graphLessons = [
  "definitions",
  "representations",
  "dfsRecursive",
  "dfsIterative",
  "bfs",
  "prim",
  "kruskal",
  "dijkstra"
];

export const lessonSections = [
  { id: "course", icon: "▣" },
  { id: "visualization", icon: "◉" },
  { id: "code", icon: "</>" },
  { id: "complexity", icon: "≋" },
  { id: "quiz", icon: "?" },
  { id: "revision", icon: "▤" },
  { id: "project", icon: "▧" }
];

export const practicalProjects = {
  definitions: {
    fr: {
      title: "Analyser un réseau de campus",
      brief: "Représente cinq bâtiments par des sommets et les liaisons piétonnes par des arêtes. Détermine les degrés, les chemins, les cycles et les composantes.",
      tasks: ["Créer V et E.", "Calculer le degré de chaque sommet.", "Identifier un chemin et un cycle.", "Dire si le graphe est connexe et biparti."]
    },
    de: {
      title: "Ein Campusnetz analysieren",
      brief: "Stelle fünf Gebäude als Knoten und Fußwege als Kanten dar. Bestimme Grade, Pfade, Zyklen und Komponenten.",
      tasks: ["V und E erzeugen.", "Grad jedes Knotens berechnen.", "Einen Pfad und einen Zyklus finden.", "Zusammenhang und Bipartitheit bestimmen."]
    },
    en: {
      title: "Analyse a campus network",
      brief: "Represent five buildings as vertices and walking links as edges. Determine degrees, paths, cycles and components.",
      tasks: ["Create V and E.", "Compute every vertex degree.", "Identify a path and a cycle.", "Determine connectivity and bipartiteness."]
    }
  },
  representations: {
    fr: {
      title: "Convertisseur de représentations",
      brief: "Écris un programme C++ qui reçoit une Kantenliste et produit une Adjazenzliste ainsi qu’une Adjazenzmatrix.",
      tasks: ["Lire |V| et |E|.", "Construire la liste d’adjacence.", "Construire la matrice.", "Comparer la mémoire utilisée."]
    },
    de: {
      title: "Darstellungskonverter",
      brief: "Schreibe ein C++-Programm, das eine Kantenliste einliest und eine Adjazenzliste sowie eine Adjazenzmatrix erzeugt.",
      tasks: ["|V| und |E| lesen.", "Adjazenzliste aufbauen.", "Matrix aufbauen.", "Speicherbedarf vergleichen."]
    },
    en: {
      title: "Representation converter",
      brief: "Write a C++ program that reads an edge list and produces an adjacency list and an adjacency matrix.",
      tasks: ["Read |V| and |E|.", "Build the adjacency list.", "Build the matrix.", "Compare memory usage."]
    }
  },
  dfsRecursive: {
    fr: {
      title: "Explorateur récursif",
      brief: "Implémente DFS récursive et affiche l’ordre d’entrée et de retour des appels.",
      tasks: ["Créer marked et edgeTo.", "Afficher l’entrée dans dfs(v).", "Afficher le backtracking.", "Tester un graphe avec cycle."]
    },
    de: {
      title: "Rekursiver Explorer",
      brief: "Implementiere rekursive DFS und gib Eintritts- und Rückkehrreihenfolge der Aufrufe aus.",
      tasks: ["marked und edgeTo erzeugen.", "Eintritt in dfs(v) ausgeben.", "Backtracking ausgeben.", "Mit einem Zyklus testen."]
    },
    en: {
      title: "Recursive explorer",
      brief: "Implement recursive DFS and print the entry and return order of calls.",
      tasks: ["Create marked and edgeTo.", "Print entry into dfs(v).", "Print backtracking.", "Test a graph with a cycle."]
    }
  },
  dfsIterative: {
    fr: {
      title: "Parcours contrôlé par Stack",
      brief: "Construis une DFS itérative permettant de changer l’ordre des voisins et de comparer les parcours obtenus.",
      tasks: ["Utiliser std::stack.", "Tester l’ordre alphabétique.", "Inverser l’ordre des voisins.", "Comparer les arbres edgeTo."]
    },
    de: {
      title: "Stack-gesteuerte Traversierung",
      brief: "Erzeuge eine iterative DFS, bei der die Nachbarreihenfolge verändert und verglichen werden kann.",
      tasks: ["std::stack verwenden.", "Alphabetische Reihenfolge testen.", "Nachbarreihenfolge umkehren.", "edgeTo-Bäume vergleichen."]
    },
    en: {
      title: "Stack-controlled traversal",
      brief: "Build an iterative DFS that lets the neighbour order change and compares the resulting traversals.",
      tasks: ["Use std::stack.", "Test alphabetical order.", "Reverse neighbour order.", "Compare edgeTo trees."]
    }
  },
  bfs: {
    fr: {
      title: "Calculateur de distances non pondérées",
      brief: "À partir d’un sommet source, calcule la distance minimale en nombre d’arêtes vers tous les sommets.",
      tasks: ["Utiliser std::queue.", "Initialiser distance[source] à 0.", "Mémoriser edgeTo.", "Reconstruire un plus court chemin."]
    },
    de: {
      title: "Distanzrechner für ungewichtete Graphen",
      brief: "Berechne ab einem Startknoten die minimale Kantenzahl zu allen Knoten.",
      tasks: ["std::queue verwenden.", "distance[source] auf 0 setzen.", "edgeTo speichern.", "Einen kürzesten Pfad rekonstruieren."]
    },
    en: {
      title: "Unweighted distance calculator",
      brief: "From a source vertex, compute the minimum number of edges to every vertex.",
      tasks: ["Use std::queue.", "Set distance[source] to 0.", "Store edgeTo.", "Reconstruct a shortest path."]
    }
  },
  prim: {
    fr: {
      title: "Réseau électrique minimal",
      brief: "Relie plusieurs bâtiments en minimisant le coût total des câbles avec Prim.",
      tasks: ["Créer un graphe pondéré connexe.", "Afficher les Randkanten.", "Afficher chaque arête choisie.", "Calculer le poids final."]
    },
    de: {
      title: "Minimales Stromnetz",
      brief: "Verbinde mehrere Gebäude mit minimalen Kabelkosten durch Prim.",
      tasks: ["Gewichteten zusammenhängenden Graphen erzeugen.", "Randkanten anzeigen.", "Jede gewählte Kante ausgeben.", "Gesamtgewicht berechnen."]
    },
    en: {
      title: "Minimum electrical network",
      brief: "Connect several buildings with minimum cable cost using Prim.",
      tasks: ["Create a connected weighted graph.", "Display frontier edges.", "Display each chosen edge.", "Compute final weight."]
    }
  },
  kruskal: {
    fr: {
      title: "MST avec Union-Find",
      brief: "Implémente Kruskal et affiche l’état des composantes après chaque arête.",
      tasks: ["Trier les arêtes.", "Créer Union-Find.", "Refuser les cycles.", "Arrêter après |V|-1 arêtes."]
    },
    de: {
      title: "MST mit Union-Find",
      brief: "Implementiere Kruskal und zeige nach jeder Kante den Zustand der Komponenten.",
      tasks: ["Kanten sortieren.", "Union-Find erzeugen.", "Zyklen verwerfen.", "Nach |V|-1 Kanten stoppen."]
    },
    en: {
      title: "MST with Union-Find",
      brief: "Implement Kruskal and display component state after each edge.",
      tasks: ["Sort edges.", "Create Union-Find.", "Reject cycles.", "Stop after |V|-1 edges."]
    }
  },
  dijkstra: {
    fr: {
      title: "Planificateur d’itinéraire",
      brief: "Calcule les plus courts chemins depuis une ville source dans un réseau routier orienté pondéré.",
      tasks: ["Initialiser distTo.", "Utiliser une min-priority queue.", "Afficher chaque relaxation.", "Reconstruire le chemin final."]
    },
    de: {
      title: "Routenplaner",
      brief: "Berechne kürzeste Pfade ab einer Startstadt in einem gerichteten gewichteten Straßennetz.",
      tasks: ["distTo initialisieren.", "Min-Priority-Queue verwenden.", "Jede Relaxation anzeigen.", "Endpfad rekonstruieren."]
    },
    en: {
      title: "Route planner",
      brief: "Compute shortest paths from a source city in a directed weighted road network.",
      tasks: ["Initialize distTo.", "Use a min-priority queue.", "Display every relaxation.", "Reconstruct the final path."]
    }
  }
};
