const L = (fr, de, en) => ({ fr, de, en });
const O = (id, fr, de, en) => ({ id, label: L(fr, de, en) });
const C = (id, code) => ({ id, label: code });

export const quizBank = {
  definitions: [
    {
      id: "definitions-path",
      type: "single",
      domain: "course",
      prompt: L("Quelle notion désigne une suite de sommets reliés par des arêtes ?", "Welche Bezeichnung steht für eine Folge verbundener Knoten?", "Which term describes a sequence of vertices connected by edges?"),
      options: [O("path", "Un chemin", "Ein Pfad", "A path"), O("degree", "Le degré", "Der Grad", "The degree"), O("matrix", "Une matrice", "Eine Matrix", "A matrix")],
      answer: "path",
      explanation: L("Un chemin est une suite de sommets consécutifs reliés par des arêtes.", "Ein Pfad ist eine Folge aufeinanderfolgender, durch Kanten verbundener Knoten.", "A path is a sequence of consecutive vertices connected by edges.")
    },
    {
      id: "definitions-tree",
      type: "single",
      domain: "course",
      prompt: L("Quelle propriété caractérise un arbre ?", "Welche Eigenschaft kennzeichnet einen Baum?", "Which property characterizes a tree?"),
      options: [O("connectedAcyclic", "Connexe et sans cycle", "Zusammenhängend und azyklisch", "Connected and acyclic"), O("dense", "Toujours dense", "Immer dicht", "Always dense"), O("directed", "Toujours orienté", "Immer gerichtet", "Always directed")],
      answer: "connectedAcyclic",
      explanation: L("Un arbre est un graphe connexe et acyclique.", "Ein Baum ist ein zusammenhängender azyklischer Graph.", "A tree is a connected acyclic graph.")
    },
    {
      id: "definitions-degree",
      type: "numeric",
      domain: "exercise",
      prompt: L("Dans le graphe contenant AB, AC et AD, quel est le degré de A ?", "Wie groß ist der Grad von A im Graphen mit AB, AC und AD?", "In the graph containing AB, AC and AD, what is the degree of A?"),
      answer: "3",
      explanation: L("Trois arêtes sont incidentes à A.", "Drei Kanten sind zu A inzident.", "Three edges are incident to A.")
    },
    {
      id: "definitions-order",
      type: "order",
      domain: "implementation",
      prompt: L("Range les étapes permettant de décrire un graphe inconnu.", "Ordne die Schritte zur Beschreibung eines unbekannten Graphen.", "Order the steps used to describe an unknown graph."),
      items: [O("vertices", "Identifier les sommets", "Knoten bestimmen", "Identify vertices"), O("edges", "Identifier les arêtes", "Kanten bestimmen", "Identify edges"), O("direction", "Déterminer l’orientation", "Richtung bestimmen", "Determine direction"), O("weights", "Déterminer les poids", "Gewichte bestimmen", "Determine weights"), O("classify", "Classer le graphe", "Graph klassifizieren", "Classify the graph")],
      answer: ["vertices", "edges", "direction", "weights", "classify"],
      explanation: L("On identifie d’abord les éléments, puis les propriétés du graphe.", "Zuerst werden Elemente, danach Eigenschaften bestimmt.", "Identify the elements first, then the graph properties.")
    }
  ],
  representations: [
    {
      id: "representations-dense",
      type: "single",
      domain: "course",
      prompt: L("Quelle représentation convient particulièrement à un graphe dense ?", "Welche Darstellung eignet sich besonders für einen dichten Graphen?", "Which representation is especially suitable for a dense graph?"),
      options: [O("matrix", "Adjazenzmatrix", "Adjazenzmatrix", "Adjacency matrix"), O("stack", "Stack", "Stack", "Stack"), O("queue", "Queue", "Queue", "Queue")],
      answer: "matrix",
      explanation: L("La matrice utilise O(V²), mais teste une arête en O(1).", "Die Matrix benötigt O(V²), prüft eine Kante aber in O(1).", "The matrix uses O(V²), but tests an edge in O(1).")
    },
    {
      id: "representations-cells",
      type: "numeric",
      domain: "exercise",
      prompt: L("Combien de cellules possède une matrice d’adjacence pour 5 sommets ?", "Wie viele Zellen besitzt eine Adjazenzmatrix für 5 Knoten?", "How many cells does an adjacency matrix for 5 vertices have?"),
      answer: "25",
      explanation: L("Une matrice 5 × 5 possède 25 cellules.", "Eine 5 × 5-Matrix besitzt 25 Zellen.", "A 5 × 5 matrix has 25 cells.")
    },
    {
      id: "representations-steps",
      type: "order",
      domain: "implementation",
      prompt: L("Range les étapes de construction d’une liste d’adjacence.", "Ordne den Aufbau einer Adjazenzliste.", "Order the construction of an adjacency list."),
      items: [O("readV", "Lire |V|", "|V| lesen", "Read |V|"), O("create", "Créer V listes", "V Listen erzeugen", "Create V lists"), O("readEdges", "Lire les arêtes", "Kanten lesen", "Read edges"), O("insert", "Insérer les voisins", "Nachbarn einfügen", "Insert neighbours"), O("verify", "Vérifier les listes", "Listen prüfen", "Verify the lists")],
      answer: ["readV", "create", "readEdges", "insert", "verify"],
      explanation: L("Les conteneurs doivent exister avant l’insertion des arêtes.", "Die Container müssen vor dem Einfügen der Kanten existieren.", "Containers must exist before edges are inserted.")
    },
    {
      id: "representations-code",
      type: "order",
      domain: "code",
      prompt: L("Remets ce fragment C++ dans l’ordre.", "Bringe dieses C++-Fragment in die richtige Reihenfolge.", "Put this C++ fragment in the correct order."),
      items: [C("a", "AdjacencyList graph(vertexCount);"), C("b", "for (const auto& [from, to] : edges) {"), C("c", "graph[from].push_back(to);"), C("d", "graph[to].push_back(from);"), C("e", "}")],
      answer: ["a", "b", "c", "d", "e"],
      explanation: L("On crée d’abord les listes, puis on insère les deux sens pour un graphe non orienté.", "Zuerst werden die Listen erzeugt, dann beide Richtungen eingefügt.", "Create the lists first, then insert both directions for an undirected graph.")
    }
  ],
  dfsRecursive: [
    {
      id: "dfs-rec-stack",
      type: "single",
      domain: "course",
      prompt: L("Quelle structure porte implicitement la DFS récursive ?", "Welche Struktur trägt rekursive DFS implizit?", "Which structure implicitly carries recursive DFS?"),
      options: [O("callStack", "La pile d’appels", "Der Aufrufstack", "The call stack"), O("queue", "Une Queue", "Eine Queue", "A queue"), O("matrix", "Une matrice", "Eine Matrix", "A matrix")],
      answer: "callStack",
      explanation: L("Chaque appel récursif est conservé sur la pile d’appels.", "Jeder rekursive Aufruf liegt auf dem Aufrufstack.", "Each recursive call is stored on the call stack.")
    },
    {
      id: "dfs-rec-mark",
      type: "single",
      domain: "exercise",
      prompt: L("Pourquoi marque-t-on un sommet avant les appels récursifs ?", "Warum wird ein Knoten vor rekursiven Aufrufen markiert?", "Why is a vertex marked before recursive calls?"),
      options: [O("cycles", "Pour éviter de tourner dans les cycles", "Um Endlosschleifen in Zyklen zu vermeiden", "To avoid looping through cycles"), O("sort", "Pour trier les sommets", "Um Knoten zu sortieren", "To sort vertices"), O("weight", "Pour calculer les poids", "Um Gewichte zu berechnen", "To compute weights")],
      answer: "cycles",
      explanation: L("marked empêche de revisiter indéfiniment le même sommet.", "marked verhindert unbegrenztes erneutes Besuchen.", "marked prevents endless revisiting.")
    },
    {
      id: "dfs-rec-order",
      type: "order",
      domain: "implementation",
      prompt: L("Range la chronologie d’une DFS récursive.", "Ordne den Ablauf einer rekursiven DFS.", "Order the recursive DFS chronology."),
      items: [O("mark", "Marquer le sommet", "Knoten markieren", "Mark the vertex"), O("iterate", "Parcourir les voisins", "Nachbarn durchlaufen", "Iterate neighbours"), O("test", "Tester marked", "marked prüfen", "Test marked"), O("edgeTo", "Enregistrer edgeTo", "edgeTo speichern", "Store edgeTo"), O("call", "Appeler DFS", "DFS aufrufen", "Call DFS"), O("return", "Revenir à l’appel précédent", "Zum vorherigen Aufruf zurückkehren", "Return to the previous call")],
      answer: ["mark", "iterate", "test", "edgeTo", "call", "return"],
      explanation: L("Le sommet est marqué avant l’exploration récursive.", "Der Knoten wird vor der rekursiven Exploration markiert.", "The vertex is marked before recursive exploration.")
    },
    {
      id: "dfs-rec-code",
      type: "order",
      domain: "code",
      prompt: L("Remets les lignes essentielles dans l’ordre.", "Ordne die wesentlichen Zeilen.", "Order the essential lines."),
      items: [C("a", "marked[vertex] = true;"), C("b", "for (int neighbour : graph[vertex]) {"), C("c", "if (!marked[neighbour]) {"), C("d", "edgeTo[neighbour] = vertex;"), C("e", "dfsRecursive(graph, neighbour, marked, edgeTo);")],
      answer: ["a", "b", "c", "d", "e"],
      explanation: L("edgeTo est fixé juste avant l’appel récursif.", "edgeTo wird direkt vor dem rekursiven Aufruf gesetzt.", "edgeTo is set immediately before the recursive call.")
    }
  ],
  dfsIterative: [
    {
      id: "dfs-it-stack",
      type: "single",
      domain: "course",
      prompt: L("Quelle structure utilise la DFS itérative ?", "Welche Struktur verwendet iterative DFS?", "Which structure does iterative DFS use?"),
      options: [O("stack", "std::stack", "std::stack", "std::stack"), O("queue", "std::queue", "std::queue", "std::queue"), O("set", "std::set uniquement", "Nur std::set", "std::set only")],
      answer: "stack",
      explanation: L("DFS suit le principe LIFO.", "DFS arbeitet nach dem LIFO-Prinzip.", "DFS follows the LIFO principle.")
    },
    {
      id: "dfs-it-trace",
      type: "single",
      domain: "trace",
      prompt: L("Sur l’arbre A→{B,C}, B→{D,E}, quel ordre obtient-on avec voisins alphabétiques et insertion inversée ?", "Welche Reihenfolge ergibt sich im Baum A→{B,C}, B→{D,E} bei alphabetischen Nachbarn und umgekehrtem Einfügen?", "For tree A→{B,C}, B→{D,E}, what order results with alphabetical neighbours and reverse pushing?"),
      options: [O("order1", "A, B, D, E, C", "A, B, D, E, C", "A, B, D, E, C"), O("order2", "A, C, B, E, D", "A, C, B, E, D", "A, C, B, E, D"), O("order3", "D, E, B, C, A", "D, E, B, C, A", "D, E, B, C, A")],
      answer: "order1",
      explanation: L("C est empilé avant B, de sorte que B est dépilé en premier.", "C wird vor B gestapelt, daher wird B zuerst entfernt.", "C is pushed before B, so B is popped first.")
    },
    {
      id: "dfs-it-order",
      type: "order",
      domain: "implementation",
      prompt: L("Range la chronologie de la DFS itérative.", "Ordne den Ablauf der iterativen DFS.", "Order iterative DFS."),
      items: [O("create", "Créer marked et Stack", "marked und Stack erzeugen", "Create marked and Stack"), O("push", "Empiler le départ", "Start stapeln", "Push the start"), O("loop", "Tester si le Stack est vide", "Stack-Leere prüfen", "Test whether Stack is empty"), O("pop", "Dépiler", "Entnehmen", "Pop"), O("mark", "Marquer", "Markieren", "Mark"), O("neighbours", "Empiler les voisins", "Nachbarn stapeln", "Push neighbours")],
      answer: ["create", "push", "loop", "pop", "mark", "neighbours"],
      explanation: L("Le sommet courant doit être retiré avant son traitement.", "Der aktuelle Knoten wird vor der Verarbeitung entfernt.", "The current vertex is popped before processing.")
    },
    {
      id: "dfs-it-code",
      type: "order",
      domain: "code",
      prompt: L("Remets le noyau C++ dans l’ordre.", "Ordne den C++-Kern.", "Order the C++ core."),
      items: [C("a", "std::stack<int> vertices;"), C("b", "vertices.push(start);"), C("c", "while (!vertices.empty()) {"), C("d", "int vertex = vertices.top();"), C("e", "vertices.pop();"), C("f", "marked[vertex] = true;")],
      answer: ["a", "b", "c", "d", "e", "f"],
      explanation: L("top() lit le sommet, puis pop() le retire.", "top() liest den Knoten, pop() entfernt ihn.", "top() reads the vertex, then pop() removes it.")
    }
  ],
  bfs: [
    {
      id: "bfs-level",
      type: "single",
      domain: "course",
      prompt: L("Comment BFS explore-t-il le graphe ?", "Wie durchsucht BFS den Graphen?", "How does BFS explore a graph?"),
      options: [O("level", "Niveau par niveau", "Ebene für Ebene", "Level by level"), O("depth", "En profondeur", "In die Tiefe", "In depth"), O("weight", "Par poids décroissant", "Nach fallendem Gewicht", "By decreasing weight")],
      answer: "level",
      explanation: L("La Queue traite tous les sommets de distance k avant k+1.", "Die Queue verarbeitet Distanz k vor k+1.", "The queue processes every distance-k vertex before distance k+1.")
    },
    {
      id: "bfs-distance",
      type: "numeric",
      domain: "exercise",
      prompt: L("Dans l’arbre A-B, A-C, B-D, B-E, quelle est la distance BFS de A à E ?", "Wie groß ist die BFS-Distanz von A nach E im Baum A-B, A-C, B-D, B-E?", "In tree A-B, A-C, B-D, B-E, what is the BFS distance from A to E?"),
      answer: "2",
      explanation: L("Le chemin A-B-E contient deux arêtes.", "Der Pfad A-B-E besitzt zwei Kanten.", "Path A-B-E contains two edges.")
    },
    {
      id: "bfs-queue",
      type: "single",
      domain: "trace",
      prompt: L("Après le traitement de A avec voisins B puis C, que contient la Queue ?", "Was enthält die Queue nach A mit den Nachbarn B und C?", "After processing A with neighbours B then C, what does the queue contain?"),
      options: [O("bc", "B, C", "B, C", "B, C"), O("cb", "C, B", "C, B", "C, B"), O("a", "A uniquement", "Nur A", "A only")],
      answer: "bc",
      explanation: L("Une Queue conserve l’ordre d’insertion FIFO.", "Eine Queue bewahrt die FIFO-Einfügereihenfolge.", "A queue preserves FIFO insertion order.")
    },
    {
      id: "bfs-code",
      type: "order",
      domain: "code",
      prompt: L("Remets le noyau BFS dans l’ordre.", "Ordne den BFS-Kern.", "Order the BFS core."),
      items: [C("a", "std::queue<int> vertices;"), C("b", "marked[start] = true;"), C("c", "vertices.push(start);"), C("d", "while (!vertices.empty()) {"), C("e", "int vertex = vertices.front();"), C("f", "vertices.pop();")],
      answer: ["a", "b", "c", "d", "e", "f"],
      explanation: L("Le départ est marqué avant son insertion pour éviter les doublons.", "Der Start wird vor dem Einfügen markiert.", "The start is marked before insertion to prevent duplicates.")
    }
  ],
  prim: [
    {
      id: "prim-frontier",
      type: "single",
      domain: "course",
      prompt: L("Quelle arête choisit Prim à chaque étape ?", "Welche Kante wählt Prim in jedem Schritt?", "Which edge does Prim choose at each step?"),
      options: [O("frontier", "La Randkante de poids minimal", "Die leichteste Randkante", "The lightest frontier edge"), O("largest", "La plus lourde", "Die schwerste", "The heaviest"), O("random", "Une arête aléatoire", "Eine zufällige Kante", "A random edge")],
      answer: "frontier",
      explanation: L("La Randkante relie l’arbre courant à un nouveau sommet.", "Die Randkante verbindet den aktuellen Baum mit einem neuen Knoten.", "The frontier edge connects the current tree to a new vertex.")
    },
    {
      id: "prim-weight",
      type: "numeric",
      domain: "exercise",
      prompt: L("Pour le triangle AB=2, BC=3, AC=6, quel est le poids du MST ?", "Wie groß ist das MST-Gewicht für AB=2, BC=3, AC=6?", "For triangle AB=2, BC=3, AC=6, what is the MST weight?"),
      answer: "5",
      explanation: L("On choisit AB et BC : 2 + 3 = 5.", "AB und BC werden gewählt: 2 + 3 = 5.", "Choose AB and BC: 2 + 3 = 5.")
    },
    {
      id: "prim-trace",
      type: "single",
      domain: "trace",
      prompt: L("Dans le graphe A-B=1, A-D=5, quel candidat est choisi en premier depuis A ?", "Welche Kante wird ab A zuerst gewählt: A-B=1 oder A-D=5?", "Which candidate is chosen first from A: A-B=1 or A-D=5?"),
      options: [O("ab", "A-B", "A-B", "A-B"), O("ad", "A-D", "A-D", "A-D")],
      answer: "ab",
      explanation: L("Prim retire la Randkante de poids minimal.", "Prim entfernt die leichteste Randkante.", "Prim removes the lightest frontier edge.")
    },
    {
      id: "prim-order",
      type: "order",
      domain: "implementation",
      prompt: L("Range les étapes de Prim.", "Ordne die Schritte von Prim.", "Order Prim's steps."),
      items: [O("start", "Choisir et marquer un départ", "Start wählen und markieren", "Choose and mark a start"), O("insert", "Insérer les Randkanten", "Randkanten einfügen", "Insert frontier edges"), O("min", "Retirer l’arête minimale", "Minimale Kante entnehmen", "Remove minimum edge"), O("reject", "Rejeter si les deux sommets sont marqués", "Verwerfen, wenn beide markiert sind", "Reject if both endpoints are marked"), O("add", "Ajouter le nouveau sommet", "Neuen Knoten hinzufügen", "Add the new vertex")],
      answer: ["start", "insert", "min", "reject", "add"],
      explanation: L("Chaque ajout étend un seul arbre courant.", "Jede Annahme erweitert einen aktuellen Baum.", "Each acceptance extends one current tree.")
    }
  ],
  kruskal: [
    {
      id: "kruskal-sort",
      type: "single",
      domain: "course",
      prompt: L("Quelle opération prépare Kruskal ?", "Welche Operation bereitet Kruskal vor?", "Which operation prepares Kruskal?"),
      options: [O("sort", "Trier les arêtes par poids", "Kanten nach Gewicht sortieren", "Sort edges by weight"), O("start", "Choisir un départ obligatoire", "Zwingend einen Start wählen", "Choose a mandatory start"), O("bfs", "Lancer BFS", "BFS starten", "Run BFS")],
      answer: "sort",
      explanation: L("Les arêtes sont examinées du plus petit au plus grand poids.", "Kanten werden von klein nach groß untersucht.", "Edges are examined from lowest to highest weight.")
    },
    {
      id: "kruskal-weight",
      type: "numeric",
      domain: "exercise",
      prompt: L("Pour les poids 1,2,3,4,5 du graphe à 4 sommets où les trois premières ne créent pas de cycle, quel est le poids du MST ?", "Wie groß ist das MST-Gewicht, wenn die Kanten 1,2,3 keinen Zyklus bilden?", "What is the MST weight when edges 1,2,3 create no cycle?"),
      answer: "6",
      explanation: L("Un MST à 4 sommets utilise 3 arêtes : 1+2+3=6.", "Ein MST mit 4 Knoten nutzt 3 Kanten: 1+2+3=6.", "An MST on 4 vertices uses 3 edges: 1+2+3=6.")
    },
    {
      id: "kruskal-union",
      type: "single",
      domain: "trace",
      prompt: L("Que fait Kruskal si les deux extrémités sont déjà dans la même composante ?", "Was tut Kruskal, wenn beide Enden schon in derselben Komponente liegen?", "What does Kruskal do when both endpoints are already in the same component?"),
      options: [O("reject", "Il rejette l’arête", "Er verwirft die Kante", "It rejects the edge"), O("accept", "Il l’accepte toujours", "Er akzeptiert sie immer", "It always accepts it"), O("restart", "Il recommence", "Er startet neu", "It restarts")],
      answer: "reject",
      explanation: L("L’ajouter créerait un cycle.", "Das Hinzufügen würde einen Zyklus erzeugen.", "Adding it would create a cycle.")
    },
    {
      id: "kruskal-order",
      type: "order",
      domain: "implementation",
      prompt: L("Range les étapes de Kruskal.", "Ordne die Schritte von Kruskal.", "Order Kruskal's steps."),
      items: [O("components", "Créer une composante par sommet", "Eine Komponente pro Knoten erzeugen", "Create one component per vertex"), O("sort", "Trier les arêtes", "Kanten sortieren", "Sort edges"), O("take", "Prendre la prochaine arête", "Nächste Kante nehmen", "Take the next edge"), O("test", "Tester Union-Find", "Union-Find prüfen", "Test Union-Find"), O("union", "Fusionner si possible", "Wenn möglich vereinigen", "Merge if possible"), O("stop", "Arrêter après V-1 arêtes", "Nach V-1 Kanten stoppen", "Stop after V-1 edges")],
      answer: ["components", "sort", "take", "test", "union", "stop"],
      explanation: L("Union-Find garantit que les arêtes acceptées ne créent pas de cycle.", "Union-Find verhindert Zyklen.", "Union-Find ensures accepted edges create no cycle.")
    }
  ],
  dijkstra: [
    {
      id: "dijkstra-positive",
      type: "single",
      domain: "course",
      prompt: L("Quelle condition du cours s’applique à Dijkstra ?", "Welche Voraussetzung gilt für Dijkstra?", "Which condition applies to Dijkstra?"),
      options: [O("positive", "Poids positifs", "Positive Gewichte", "Positive weights"), O("negative", "Poids négatifs uniquement", "Nur negative Gewichte", "Negative weights only"), O("none", "Aucune arête", "Keine Kanten", "No edges")],
      answer: "positive",
      explanation: L("Le chapitre présente Dijkstra pour des poids positifs.", "Das Kapitel behandelt Dijkstra mit positiven Gewichten.", "The chapter presents Dijkstra for positive weights.")
    },
    {
      id: "dijkstra-distance",
      type: "numeric",
      domain: "exercise",
      prompt: L("Avec A→B=2, B→C=3 et A→C=8, quelle est la distance minimale de A à C ?", "Wie groß ist die minimale Distanz A→C bei A→B=2, B→C=3, A→C=8?", "With A→B=2, B→C=3 and A→C=8, what is the shortest distance from A to C?"),
      answer: "5",
      explanation: L("Le chemin A→B→C coûte 2+3=5, donc il améliore 8.", "A→B→C kostet 2+3=5 und verbessert 8.", "Path A→B→C costs 2+3=5 and improves 8.")
    },
    {
      id: "dijkstra-relax",
      type: "single",
      domain: "trace",
      prompt: L("Quand une relaxation améliore une distance, quelles structures changent ?", "Welche Strukturen ändern sich bei erfolgreicher Relaxation?", "Which structures change after a successful relaxation?"),
      options: [O("all", "distTo, edgeTo et la priorité", "distTo, edgeTo und Priorität", "distTo, edgeTo and priority"), O("onlyEdge", "Seulement edgeTo", "Nur edgeTo", "Only edgeTo"), O("visited", "Seulement visited", "Nur visited", "Only visited")],
      answer: "all",
      explanation: L("La nouvelle meilleure distance doit être mémorisée et replanifiée.", "Die neue beste Distanz wird gespeichert und neu priorisiert.", "The new best distance is stored and reprioritized.")
    },
    {
      id: "dijkstra-order",
      type: "order",
      domain: "implementation",
      prompt: L("Range la chronologie de Dijkstra.", "Ordne den Ablauf von Dijkstra.", "Order Dijkstra's chronology."),
      items: [O("infinity", "Initialiser à ∞", "Mit ∞ initialisieren", "Initialize to ∞"), O("zero", "Mettre le départ à 0", "Start auf 0 setzen", "Set start to 0"), O("insert", "Insérer le départ", "Start einfügen", "Insert start"), O("extract", "Extraire le minimum", "Minimum entnehmen", "Extract minimum"), O("relax", "Relaxer les arêtes", "Kanten relaxieren", "Relax edges"), O("update", "Mettre à jour la priorité", "Priorität aktualisieren", "Update priority")],
      answer: ["infinity", "zero", "insert", "extract", "relax", "update"],
      explanation: L("Chaque extraction déclenche les relaxations sortantes.", "Jede Extraktion löst die ausgehenden Relaxationen aus.", "Each extraction triggers outgoing relaxations.")
    }
  ]
};

export function localize(value, language) {
  return typeof value === "string" ? value : value[language] ?? value.fr;
}
