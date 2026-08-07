export const translations = {
  "fr": {
    "language": "Langue",
    "chapter": "Kapitel 7 · Elementare Graphenalgorithmen",
    "modulesCount": "modules",
    "languagesCount": "langues",
    "compilable": "code compilable",
    "groups": {
      "fundamentals": "Fondements",
      "traversal": "Parcours",
      "mst": "Arbre couvrant minimal",
      "shortestPaths": "Plus courts chemins"
    },
    "tabs": {
      "course": "Cours",
      "visualization": "Visualisation",
      "code": "Code C++",
      "complexity": "Complexité",
      "quiz": "Quiz",
      "revision": "Fiche de révision"
    },
    "labels": {
      "graph": "Graphe",
      "start": "Sommet de départ",
      "level": "Niveau",
      "current": "Sommet actuel",
      "visited": "Sommets visités",
      "structure": "Structure",
      "selected": "Arêtes retenues",
      "considered": "Arête examinée",
      "rejected": "Arêtes rejetées",
      "candidates": "Candidats",
      "distances": "distTo",
      "edgeTo": "edgeTo",
      "components": "Composantes",
      "total": "Poids total",
      "empty": "Vide",
      "degree": "Degré",
      "density": "Densité",
      "connected": "Composantes connexes",
      "bipartite": "Biparti",
      "yes": "Oui",
      "no": "Non",
      "representation": "Représentation"
    },
    "controls": {
      "reset": "Début",
      "previous": "Précédent",
      "play": "Lecture",
      "pause": "Pause",
      "next": "Suivant",
      "check": "Vérifier",
      "shuffle": "Mélanger",
      "copy": "Copier"
    },
    "generic": {
      "ready": "Prêt.",
      "completed": "Algorithme terminé.",
      "correct": "Correct.",
      "incorrect": "Ce n’est pas encore correct.",
      "expected": "Réponse attendue",
      "copied": "Code copié.",
      "source": "Contenu structuré à partir du chapitre Elementare Graphenalgorithmen fourni."
    },
    "quiz": {
      "mcq": "Question à choix multiple",
      "code": "Remets le code dans le bon ordre",
      "steps": "Range la chronologie d’implémentation"
    },
    "representations": {
      "edgeList": "Kantenliste",
      "nodeList": "Knotenliste",
      "adjacencyMatrix": "Adjazenzmatrix",
      "adjacencyList": "Adjazenzliste"
    },
    "complexity": {
      "memory": "Mémoire",
      "add": "Ajouter une arête",
      "test": "Tester l’adjacence",
      "neighbours": "Parcourir les voisins"
    },
    "steps": {
      "identifyVertices": "Identifier les sommets.",
      "identifyEdges": "Identifier les arêtes.",
      "determineDirection": "Déterminer si le graphe est orienté.",
      "determineWeights": "Déterminer si les arêtes sont pondérées.",
      "classifyGraph": "Classer le graphe.",
      "readV": "Lire |V|.",
      "readE": "Lire |E|.",
      "createStorage": "Créer la structure de stockage.",
      "insertEdges": "Insérer toutes les arêtes.",
      "verify": "Vérifier les voisins.",
      "createMarked": "Créer le tableau marked.",
      "markVertex": "Marquer le sommet courant.",
      "iterateNeighbours": "Parcourir les voisins.",
      "storePredecessor": "Mémoriser edgeTo.",
      "recursiveCall": "Appeler DFS sur le voisin.",
      "backtrack": "Revenir dans l’appel précédent.",
      "createStack": "Créer le Stack.",
      "pushStart": "Empiler le départ.",
      "popVertex": "Dépiler un sommet.",
      "pushNeighbours": "Empiler les voisins non visités.",
      "createQueue": "Créer la Queue.",
      "markStart": "Marquer le départ comme découvert.",
      "enqueueStart": "Enfiler le départ.",
      "dequeue": "Retirer la tête de la Queue.",
      "enqueueNeighbours": "Enfiler les voisins non visités.",
      "chooseStart": "Choisir un sommet de départ.",
      "markStartPrim": "Marquer ce sommet.",
      "insertFrontier": "Insérer ses Randkanten.",
      "removeMinimum": "Retirer l’arête minimale.",
      "rejectCycle": "Rejeter une arête qui crée un cycle.",
      "addVertex": "Ajouter le nouveau sommet.",
      "singleTrees": "Créer un arbre par sommet.",
      "sortEdges": "Trier les arêtes.",
      "takeEdge": "Prendre la prochaine arête.",
      "testComponents": "Tester les composantes.",
      "unionComponents": "Fusionner les composantes.",
      "stopVMinusOne": "Arrêter après V-1 arêtes.",
      "infinity": "Initialiser distTo à ∞.",
      "startZero": "Mettre distTo[s] à 0.",
      "insertStart": "Insérer s dans la file de priorité.",
      "extractMin": "Extraire le coût minimal.",
      "relaxEdges": "Relaxer les arêtes sortantes.",
      "updatePriority": "Mettre à jour la priorité."
    },
    "modules": {
      "definitions": {
        "name": "Définitions",
        "title": "Vocabulaire fondamental des graphes",
        "intro": "Un graphe G = (V,E) associe des sommets V et des arêtes E.",
        "cards": [
          [
            "Graphes orientés et non orientés",
            "Dans un graphe orienté, (v,w) et (w,v) sont distinctes. Dans un graphe non orienté, la paire est non ordonnée."
          ],
          [
            "Chemin et cycle",
            "Un chemin est une suite de sommets reliés. Un cycle commence et finit au même sommet."
          ],
          [
            "Connexité",
            "Un graphe connexe possède un chemin entre chaque paire de sommets. Sinon, il contient plusieurs composantes."
          ],
          [
            "Arbre et forêt",
            "Un arbre est connexe et acyclique. Un Spannbaum contient tous les sommets."
          ],
          [
            "Schlingen et arêtes parallèles",
            "Une Schlinge relie un sommet à lui-même. Des arêtes parallèles relient la même paire."
          ],
          [
            "Densité et bipartition",
            "La densité compare les arêtes présentes aux arêtes possibles. Un graphe biparti se sépare en deux ensembles."
          ]
        ],
        "revision": [
          "G = (V,E).",
          "Le degré compte les arêtes incidentes.",
          "Un arbre est connexe et sans cycle.",
          "Un Spannwald couvre toutes les composantes.",
          "Pour un graphe simple non orienté, |E| ≤ |V|(|V|-1)/2."
        ],
        "question": "Quelle notion désigne une suite de sommets reliés par des arêtes ?",
        "options": [
          [
            "path",
            "Un chemin"
          ],
          [
            "degree",
            "Le degré"
          ],
          [
            "matrix",
            "Une matrice"
          ]
        ],
        "answerLabel": "Un chemin"
      },
      "representations": {
        "name": "Datenstrukturen",
        "title": "Représenter un graphe en mémoire",
        "intro": "Le chapitre compare Kantenliste, Knotenliste, Adjazenzmatrix et Adjazenzliste.",
        "cards": [
          [
            "Kantenliste",
            "Stocke les extrémités de chaque arête. Compacte, mais la recherche des voisins peut parcourir toutes les arêtes."
          ],
          [
            "Knotenliste",
            "Stocke pour chaque sommet son nombre de voisins puis ses voisins."
          ],
          [
            "Adjazenzmatrix",
            "Une matrice |V|×|V| teste une arête en O(1) et convient aux graphes denses."
          ],
          [
            "Adjazenzliste",
            "Chaque sommet possède sa liste de voisins. Mémoire O(V+E), parcours O(deg(v))."
          ]
        ],
        "revision": [
          "Kantenliste : mémoire O(E).",
          "Adjazenzmatrix : mémoire O(V²).",
          "Adjazenzliste : mémoire O(V+E).",
          "La matrice convient aux graphes denses.",
          "La liste convient aux graphes clairsemés."
        ],
        "question": "Quelle représentation convient particulièrement à un graphe dense ?",
        "options": [
          [
            "matrix",
            "Adjazenzmatrix"
          ],
          [
            "edge",
            "Kantenliste seulement"
          ],
          [
            "stack",
            "Stack"
          ]
        ],
        "answerLabel": "Adjazenzmatrix"
      },
      "dfsRecursive": {
        "name": "DFS récursive",
        "title": "Rekursive Tiefensuche",
        "intro": "La fonction marque un sommet, visite chaque voisin non marqué puis revient grâce à la pile d’appels.",
        "cards": [
          [
            "Principe",
            "Explorer une branche aussi profondément que possible avant le backtracking."
          ],
          [
            "marked",
            "Évite les appels infinis dans les cycles."
          ],
          [
            "edgeTo",
            "Mémorise le prédécesseur pour reconstruire un chemin."
          ],
          [
            "Composantes connexes",
            "Relancer DFS depuis chaque sommet non marqué permet de compter les composantes."
          ]
        ],
        "revision": [
          "Marquer avant de parcourir les voisins.",
          "La pile d’appels joue le rôle de Stack.",
          "edgeTo[w] = v avant DFS(w).",
          "Une DFS visite une composante.",
          "Temps O(V+E), mémoire O(V)."
        ],
        "question": "Quelle structure porte implicitement la DFS récursive ?",
        "options": [
          [
            "callStack",
            "La pile d’appels"
          ],
          [
            "queue",
            "Une Queue"
          ],
          [
            "matrix",
            "Une matrice"
          ]
        ],
        "answerLabel": "La pile d’appels"
      },
      "dfsIterative": {
        "name": "DFS itérative",
        "title": "Iterative Tiefensuche",
        "intro": "La version itérative remplace la récursion par un Stack explicite.",
        "cards": [
          [
            "Stack LIFO",
            "Le dernier sommet ajouté est le premier retiré."
          ],
          [
            "Ordre de visite",
            "L’ordre dépend de l’ordre des voisins et de leur insertion."
          ],
          [
            "Marquage",
            "Le support présente une variante marquant lors du retrait du Stack."
          ],
          [
            "Applications",
            "Connexité, chemins et composantes connexes."
          ]
        ],
        "revision": [
          "Empiler le départ.",
          "Dépiler puis marquer.",
          "Empiler les voisins non visités.",
          "edgeTo mémorise le Suchbaum.",
          "Temps O(V+E), mémoire O(V)."
        ],
        "question": "Quelle structure utilise la DFS itérative ?",
        "options": [
          [
            "stack",
            "std::stack"
          ],
          [
            "queue",
            "std::queue"
          ],
          [
            "heap",
            "Min-Heap"
          ]
        ],
        "answerLabel": "std::stack"
      },
      "bfs": {
        "name": "BFS",
        "title": "Iterative Breitensuche",
        "intro": "BFS utilise une Queue et parcourt le graphe niveau par niveau.",
        "cards": [
          [
            "Queue FIFO",
            "Le premier sommet découvert est traité en premier."
          ],
          [
            "Niveaux",
            "Les sommets à distance k précèdent ceux à distance k+1."
          ],
          [
            "distance",
            "distance[w] = distance[v] + 1 lors de la découverte."
          ],
          [
            "Plus courts chemins",
            "Dans un graphe non pondéré, BFS minimise le nombre d’arêtes."
          ]
        ],
        "revision": [
          "Marquer dès la découverte.",
          "Utiliser une Queue FIFO.",
          "edgeTo reconstruit les chemins.",
          "Les distances comptent les arêtes.",
          "Temps O(V+E), mémoire O(V)."
        ],
        "question": "Comment BFS explore-t-il le graphe ?",
        "options": [
          [
            "depth",
            "En profondeur"
          ],
          [
            "level",
            "Niveau par niveau"
          ],
          [
            "weight",
            "Selon le poids"
          ]
        ],
        "answerLabel": "Niveau par niveau"
      },
      "prim": {
        "name": "Prim",
        "title": "Algorithmus von Prim",
        "intro": "Prim ajoute toujours la plus légère Randkante reliant l’arbre courant à un nouveau sommet.",
        "cards": [
          [
            "Condition",
            "Graphe non orienté, pondéré et connexe."
          ],
          [
            "marked",
            "Indique les sommets déjà dans le MST."
          ],
          [
            "Randkanten",
            "Stockées dans une Min-Priority-Queue."
          ],
          [
            "Arrêt",
            "Le MST possède |V|-1 arêtes."
          ]
        ],
        "revision": [
          "Choisir un départ.",
          "Insérer les Randkanten.",
          "Retirer l’arête minimale.",
          "Rejeter si les deux extrémités sont marquées.",
          "Support : O(E log E)."
        ],
        "question": "Quelle arête Prim choisit-il ?",
        "options": [
          [
            "frontier",
            "La Randkante de poids minimal"
          ],
          [
            "global",
            "Une arête quelconque"
          ],
          [
            "largest",
            "La plus lourde"
          ]
        ],
        "answerLabel": "La Randkante de poids minimal"
      },
      "kruskal": {
        "name": "Kruskal",
        "title": "Algorithmus von Kruskal",
        "intro": "Kruskal trie toutes les arêtes et accepte celles qui relient deux composantes différentes.",
        "cards": [
          [
            "Départ",
            "Chaque sommet forme initialement un arbre."
          ],
          [
            "Tri",
            "Les arêtes sont traitées du plus petit au plus grand poids."
          ],
          [
            "Union-Find",
            "Détecte si les extrémités sont déjà dans la même composante."
          ],
          [
            "Arrêt",
            "Le MST est complet après |V|-1 arêtes."
          ]
        ],
        "revision": [
          "Créer V composantes.",
          "Trier les arêtes.",
          "Accepter sans créer de cycle.",
          "Fusionner avec Union-Find.",
          "Arrêter après V-1 arêtes."
        ],
        "question": "Que fait Kruskal en premier ?",
        "options": [
          [
            "sort",
            "Trier les arêtes par poids"
          ],
          [
            "start",
            "Choisir un sommet de départ"
          ],
          [
            "bfs",
            "Lancer BFS"
          ]
        ],
        "answerLabel": "Trier les arêtes par poids"
      },
      "dijkstra": {
        "name": "Dijkstra",
        "title": "Dijkstra-Algorithmus",
        "intro": "Dijkstra calcule un Kürzeste-Pfade-Baum dans un Digraph pondéré à poids positifs.",
        "cards": [
          [
            "distTo",
            "Meilleure distance connue depuis le départ."
          ],
          [
            "Relaxation",
            "Améliore w si distTo[v] + poids(v,w) < distTo[w]."
          ],
          [
            "edgeTo",
            "Conserve l’arête réalisant la meilleure distance."
          ],
          [
            "Priorité",
            "La Queue priorise le coût total du chemin depuis s."
          ]
        ],
        "revision": [
          "Initialiser à ∞, départ à 0.",
          "Extraire la distance minimale.",
          "Relaxer les arêtes sortantes.",
          "Mettre à jour distTo, edgeTo et la priorité.",
          "O(E log V), mémoire O(V)."
        ],
        "question": "Quelle condition s’applique à Dijkstra ?",
        "options": [
          [
            "positive",
            "Poids positifs"
          ],
          [
            "negative",
            "Poids négatifs"
          ],
          [
            "unweighted",
            "Graphe non pondéré"
          ]
        ],
        "answerLabel": "Poids positifs"
      }
    },
    "graphNames": {
      "chain": "Chaîne simple",
      "tree": "Arbre",
      "cycles": "Graphe avec cycles",
      "disconnected": "Graphe non connexe",
      "complex": "Graphe complexe",
      "triangle": "Triangle pondéré",
      "weighted-small": "Pondéré simple",
      "weighted-medium": "Pondéré intermédiaire",
      "weighted-complex": "Pondéré complexe",
      "directed-simple": "Digraph simple",
      "directed-medium": "Digraph intermédiaire",
      "directed-complex": "Digraph complexe"
    }
  },
  "de": {
    "language": "Sprache",
    "chapter": "Kapitel 7 · Elementare Graphenalgorithmen",
    "modulesCount": "Module",
    "languagesCount": "Sprachen",
    "compilable": "kompilierbarer Code",
    "groups": {
      "fundamentals": "Grundlagen",
      "traversal": "Traversierung",
      "mst": "Minimaler Spannbaum",
      "shortestPaths": "Kürzeste Pfade"
    },
    "tabs": {
      "course": "Kurs",
      "visualization": "Visualisierung",
      "code": "C++-Code",
      "complexity": "Komplexität",
      "quiz": "Quiz",
      "revision": "Spickzettel"
    },
    "labels": {
      "graph": "Graph",
      "start": "Startknoten",
      "level": "Stufe",
      "current": "Aktueller Knoten",
      "visited": "Besuchte Knoten",
      "structure": "Struktur",
      "selected": "Ausgewählte Kanten",
      "considered": "Untersuchte Kante",
      "rejected": "Verworfene Kanten",
      "candidates": "Kandidaten",
      "distances": "distTo",
      "edgeTo": "edgeTo",
      "components": "Komponenten",
      "total": "Gesamtgewicht",
      "empty": "Leer",
      "degree": "Grad",
      "density": "Dichte",
      "connected": "Zusammenhangskomponenten",
      "bipartite": "Bipartit",
      "yes": "Ja",
      "no": "Nein",
      "representation": "Darstellung"
    },
    "controls": {
      "reset": "Anfang",
      "previous": "Zurück",
      "play": "Abspielen",
      "pause": "Pause",
      "next": "Weiter",
      "check": "Überprüfen",
      "shuffle": "Mischen",
      "copy": "Kopieren"
    },
    "generic": {
      "ready": "Bereit.",
      "completed": "Algorithmus beendet.",
      "correct": "Richtig.",
      "incorrect": "Die Reihenfolge ist noch nicht richtig.",
      "expected": "Erwartete Antwort",
      "copied": "Code kopiert.",
      "source": "Inhalt nach dem bereitgestellten Kapitel Elementare Graphenalgorithmen strukturiert."
    },
    "quiz": {
      "mcq": "Multiple-Choice-Frage",
      "code": "Bringe den Code in die richtige Reihenfolge",
      "steps": "Ordne die Implementierungsschritte"
    },
    "representations": {
      "edgeList": "Kantenliste",
      "nodeList": "Knotenliste",
      "adjacencyMatrix": "Adjazenzmatrix",
      "adjacencyList": "Adjazenzliste"
    },
    "complexity": {
      "memory": "Speicher",
      "add": "Kante hinzufügen",
      "test": "Adjazenz prüfen",
      "neighbours": "Nachbarn durchlaufen"
    },
    "steps": {
      "identifyVertices": "Knoten bestimmen.",
      "identifyEdges": "Kanten bestimmen.",
      "determineDirection": "Gerichtet oder ungerichtet bestimmen.",
      "determineWeights": "Gewichtung bestimmen.",
      "classifyGraph": "Graph klassifizieren.",
      "readV": "|V| lesen.",
      "readE": "|E| lesen.",
      "createStorage": "Speicherstruktur erzeugen.",
      "insertEdges": "Alle Kanten einfügen.",
      "verify": "Nachbarschaften überprüfen.",
      "createMarked": "marked-Array erzeugen.",
      "markVertex": "Aktuellen Knoten markieren.",
      "iterateNeighbours": "Nachbarn durchlaufen.",
      "storePredecessor": "edgeTo speichern.",
      "recursiveCall": "DFS für den Nachbarn aufrufen.",
      "backtrack": "Zum vorherigen Aufruf zurückkehren.",
      "createStack": "Stack erzeugen.",
      "pushStart": "Startknoten auf den Stack legen.",
      "popVertex": "Knoten vom Stack entfernen.",
      "pushNeighbours": "Unbesuchte Nachbarn auf den Stack legen.",
      "createQueue": "Queue erzeugen.",
      "markStart": "Start als entdeckt markieren.",
      "enqueueStart": "Start in die Queue einfügen.",
      "dequeue": "Ersten Queue-Knoten entfernen.",
      "enqueueNeighbours": "Unbesuchte Nachbarn einfügen.",
      "chooseStart": "Startknoten wählen.",
      "markStartPrim": "Startknoten markieren.",
      "insertFrontier": "Randkanten einfügen.",
      "removeMinimum": "Minimale Kante entnehmen.",
      "rejectCycle": "Zyklische Kante verwerfen.",
      "addVertex": "Neuen Knoten hinzufügen.",
      "singleTrees": "Pro Knoten einen Baum erzeugen.",
      "sortEdges": "Kanten sortieren.",
      "takeEdge": "Nächste Kante nehmen.",
      "testComponents": "Komponenten testen.",
      "unionComponents": "Komponenten vereinigen.",
      "stopVMinusOne": "Nach V-1 Kanten stoppen.",
      "infinity": "distTo mit ∞ initialisieren.",
      "startZero": "distTo[s] auf 0 setzen.",
      "insertStart": "s in die Priority Queue einfügen.",
      "extractMin": "Minimale Distanz entnehmen.",
      "relaxEdges": "Ausgehende Kanten relaxieren.",
      "updatePriority": "Priorität aktualisieren."
    },
    "modules": {
      "definitions": {
        "name": "Definitionen",
        "title": "Grundbegriffe der Graphentheorie",
        "intro": "Ein Graph G = (V,E) besteht aus Knoten V und Kanten E.",
        "cards": [
          [
            "Gerichtet und ungerichtet",
            "In gerichteten Graphen sind (v,w) und (w,v) verschieden."
          ],
          [
            "Pfad und Zyklus",
            "Ein Pfad ist eine Folge verbundener Knoten; ein Zyklus endet am Start."
          ],
          [
            "Zusammenhang",
            "Ein zusammenhängender Graph besitzt zwischen jedem Knotenpaar einen Pfad."
          ],
          [
            "Baum und Wald",
            "Ein Baum ist zusammenhängend und azyklisch; ein Spannbaum enthält alle Knoten."
          ],
          [
            "Schlingen und parallele Kanten",
            "Eine Schlinge verbindet einen Knoten mit sich selbst."
          ],
          [
            "Dichte und Bipartition",
            "Dichte misst vorhandene mögliche Kanten; bipartite Graphen haben zwei Knotenmengen."
          ]
        ],
        "revision": [
          "G = (V,E).",
          "Der Grad zählt inzidente Kanten.",
          "Ein Baum ist zusammenhängend und azyklisch.",
          "Ein Spannwald deckt alle Komponenten ab.",
          "|E| ≤ |V|(|V|-1)/2 für einfache ungerichtete Graphen."
        ],
        "question": "Wie heißt eine Folge von Knoten, die durch Kanten verbunden sind?",
        "options": [
          [
            "path",
            "Pfad"
          ],
          [
            "degree",
            "Grad"
          ],
          [
            "matrix",
            "Matrix"
          ]
        ],
        "answerLabel": "Pfad"
      },
      "representations": {
        "name": "Datenstrukturen",
        "title": "Graphen im Speicher darstellen",
        "intro": "Kantenliste, Knotenliste, Adjazenzmatrix und Adjazenzliste werden verglichen.",
        "cards": [
          [
            "Kantenliste",
            "Speichert die Endpunkte; Nachbarsuche kann alle Kanten durchlaufen."
          ],
          [
            "Knotenliste",
            "Speichert pro Knoten den Adjazenzgrad und die Nachbarn."
          ],
          [
            "Adjazenzmatrix",
            "|V|×|V|, Kantentest O(1), geeignet für dichte Graphen."
          ],
          [
            "Adjazenzliste",
            "Speicher O(V+E), Nachbardurchlauf O(deg(v))."
          ]
        ],
        "revision": [
          "Kantenliste: O(E).",
          "Adjazenzmatrix: O(V²).",
          "Adjazenzliste: O(V+E).",
          "Matrix für dichte Graphen.",
          "Liste für dünne Graphen."
        ],
        "question": "Welche Darstellung eignet sich für dichte Graphen?",
        "options": [
          [
            "matrix",
            "Adjazenzmatrix"
          ],
          [
            "edge",
            "Nur Kantenliste"
          ],
          [
            "stack",
            "Stack"
          ]
        ],
        "answerLabel": "Adjazenzmatrix"
      },
      "dfsRecursive": {
        "name": "Rekursive DFS",
        "title": "Rekursive Tiefensuche",
        "intro": "Markieren, unmarkierte Nachbarn besuchen und über den Aufrufstack zurückkehren.",
        "cards": [
          [
            "Prinzip",
            "Einen Zweig tief verfolgen, dann zurückgehen."
          ],
          [
            "marked",
            "Verhindert Rekursion in Zyklen."
          ],
          [
            "edgeTo",
            "Speichert Vorgänger zur Pfadrekonstruktion."
          ],
          [
            "Komponenten",
            "DFS für unmarkierte Knoten wiederholen."
          ]
        ],
        "revision": [
          "Vor den Nachbarn markieren.",
          "Aufrufstack wirkt als Stack.",
          "edgeTo[w] = v vor DFS(w).",
          "Eine DFS besucht eine Komponente.",
          "O(V+E), Speicher O(V)."
        ],
        "question": "Welche Struktur trägt rekursive DFS?",
        "options": [
          [
            "callStack",
            "Aufrufstack"
          ],
          [
            "queue",
            "Queue"
          ],
          [
            "matrix",
            "Matrix"
          ]
        ],
        "answerLabel": "Aufrufstack"
      },
      "dfsIterative": {
        "name": "Iterative DFS",
        "title": "Iterative Tiefensuche",
        "intro": "Die Rekursion wird durch einen expliziten Stack ersetzt.",
        "cards": [
          [
            "LIFO-Stack",
            "Zuletzt eingefügt, zuerst entfernt."
          ],
          [
            "Reihenfolge",
            "Die Nachbarreihenfolge beeinflusst den Ablauf."
          ],
          [
            "Markierung",
            "Die Folien markieren in einer Variante beim Entnehmen."
          ],
          [
            "Anwendungen",
            "Zusammenhang, Pfade und Komponenten."
          ]
        ],
        "revision": [
          "Start auf Stack.",
          "Entnehmen und markieren.",
          "Unbesuchte Nachbarn einfügen.",
          "edgeTo speichert den Suchbaum.",
          "O(V+E), Speicher O(V)."
        ],
        "question": "Welche Struktur verwendet iterative DFS?",
        "options": [
          [
            "stack",
            "std::stack"
          ],
          [
            "queue",
            "std::queue"
          ],
          [
            "heap",
            "Min-Heap"
          ]
        ],
        "answerLabel": "std::stack"
      },
      "bfs": {
        "name": "BFS",
        "title": "Iterative Breitensuche",
        "intro": "BFS verwendet eine Queue und besucht Ebene für Ebene.",
        "cards": [
          [
            "FIFO-Queue",
            "Zuerst entdeckt, zuerst verarbeitet."
          ],
          [
            "Ebenen",
            "Distanz k vor Distanz k+1."
          ],
          [
            "distance",
            "distance[w] = distance[v] + 1."
          ],
          [
            "Kürzeste Pfade",
            "In ungewichteten Graphen minimiert BFS die Kantenzahl."
          ]
        ],
        "revision": [
          "Beim Entdecken markieren.",
          "FIFO-Queue.",
          "edgeTo rekonstruiert Pfade.",
          "Distanzen zählen Kanten.",
          "O(V+E), Speicher O(V)."
        ],
        "question": "Wie durchsucht BFS den Graphen?",
        "options": [
          [
            "depth",
            "In die Tiefe"
          ],
          [
            "level",
            "Ebene für Ebene"
          ],
          [
            "weight",
            "Nach Gewicht"
          ]
        ],
        "answerLabel": "Ebene für Ebene"
      },
      "prim": {
        "name": "Prim",
        "title": "Algorithmus von Prim",
        "intro": "Prim fügt jeweils die leichteste Randkante zu einem neuen Knoten hinzu.",
        "cards": [
          [
            "Voraussetzung",
            "Ungerichtet, gewichtet, zusammenhängend."
          ],
          [
            "marked",
            "Markiert MST-Knoten."
          ],
          [
            "Randkanten",
            "Min-Priority-Queue."
          ],
          [
            "Abbruch",
            "MST hat |V|-1 Kanten."
          ]
        ],
        "revision": [
          "Start wählen.",
          "Randkanten einfügen.",
          "Minimale Kante entnehmen.",
          "Interne Kante verwerfen.",
          "Folien: O(E log E)."
        ],
        "question": "Welche Kante wählt Prim?",
        "options": [
          [
            "frontier",
            "Leichteste Randkante"
          ],
          [
            "global",
            "Beliebige Kante"
          ],
          [
            "largest",
            "Schwerste Kante"
          ]
        ],
        "answerLabel": "Leichteste Randkante"
      },
      "kruskal": {
        "name": "Kruskal",
        "title": "Algorithmus von Kruskal",
        "intro": "Kruskal sortiert Kanten und verbindet verschiedene Komponenten.",
        "cards": [
          [
            "Start",
            "Jeder Knoten ist ein Baum."
          ],
          [
            "Sortierung",
            "Kleinste Gewichte zuerst."
          ],
          [
            "Union-Find",
            "Testet gleiche Komponenten."
          ],
          [
            "Abbruch",
            "Nach |V|-1 Kanten."
          ]
        ],
        "revision": [
          "V Komponenten.",
          "Kanten sortieren.",
          "Zykelfreie Kante akzeptieren.",
          "Union-Find vereinigen.",
          "Nach V-1 stoppen."
        ],
        "question": "Was geschieht zuerst?",
        "options": [
          [
            "sort",
            "Kanten nach Gewicht sortieren"
          ],
          [
            "start",
            "Startknoten wählen"
          ],
          [
            "bfs",
            "BFS starten"
          ]
        ],
        "answerLabel": "Kanten nach Gewicht sortieren"
      },
      "dijkstra": {
        "name": "Dijkstra",
        "title": "Dijkstra-Algorithmus",
        "intro": "Dijkstra berechnet einen Kürzeste-Pfade-Baum bei positiven Gewichten.",
        "cards": [
          [
            "distTo",
            "Beste bekannte Distanz."
          ],
          [
            "Relaxation",
            "Verbesserung bei kleinerem Kandidaten."
          ],
          [
            "edgeTo",
            "Speichert beste Kante."
          ],
          [
            "Priorität",
            "Gesamtkosten ab s."
          ]
        ],
        "revision": [
          "∞ initialisieren, Start 0.",
          "Minimum entnehmen.",
          "Ausgehende Kanten relaxieren.",
          "Daten und Priorität aktualisieren.",
          "O(E log V), Speicher O(V)."
        ],
        "question": "Welche Voraussetzung gilt?",
        "options": [
          [
            "positive",
            "Positive Gewichte"
          ],
          [
            "negative",
            "Negative Gewichte"
          ],
          [
            "unweighted",
            "Ungewichteter Graph"
          ]
        ],
        "answerLabel": "Positive Gewichte"
      }
    },
    "graphNames": {
      "chain": "Einfache Kette",
      "tree": "Baum",
      "cycles": "Graph mit Zyklen",
      "disconnected": "Nicht zusammenhängender Graph",
      "complex": "Komplexer Graph",
      "triangle": "Gewichtetes Dreieck",
      "weighted-small": "Einfacher gewichteter Graph",
      "weighted-medium": "Mittlerer gewichteter Graph",
      "weighted-complex": "Komplexer gewichteter Graph",
      "directed-simple": "Einfacher Digraph",
      "directed-medium": "Mittlerer Digraph",
      "directed-complex": "Komplexer Digraph"
    }
  },
  "en": {
    "language": "Language",
    "chapter": "Chapter 7 · Elementary Graph Algorithms",
    "modulesCount": "modules",
    "languagesCount": "languages",
    "compilable": "compilable code",
    "groups": {
      "fundamentals": "Fundamentals",
      "traversal": "Traversal",
      "mst": "Minimum spanning tree",
      "shortestPaths": "Shortest paths"
    },
    "tabs": {
      "course": "Course",
      "visualization": "Visualization",
      "code": "C++ code",
      "complexity": "Complexity",
      "quiz": "Quiz",
      "revision": "Revision sheet"
    },
    "labels": {
      "graph": "Graph",
      "start": "Starting vertex",
      "level": "Level",
      "current": "Current vertex",
      "visited": "Visited vertices",
      "structure": "Structure",
      "selected": "Selected edges",
      "considered": "Examined edge",
      "rejected": "Rejected edges",
      "candidates": "Candidates",
      "distances": "distTo",
      "edgeTo": "edgeTo",
      "components": "Components",
      "total": "Total weight",
      "empty": "Empty",
      "degree": "Degree",
      "density": "Density",
      "connected": "Connected components",
      "bipartite": "Bipartite",
      "yes": "Yes",
      "no": "No",
      "representation": "Representation"
    },
    "controls": {
      "reset": "Start",
      "previous": "Previous",
      "play": "Play",
      "pause": "Pause",
      "next": "Next",
      "check": "Check",
      "shuffle": "Shuffle",
      "copy": "Copy"
    },
    "generic": {
      "ready": "Ready.",
      "completed": "Algorithm completed.",
      "correct": "Correct.",
      "incorrect": "The order is not correct yet.",
      "expected": "Expected answer",
      "copied": "Code copied.",
      "source": "Content structured from the supplied Elementary Graph Algorithms chapter."
    },
    "quiz": {
      "mcq": "Multiple-choice question",
      "code": "Put the code in the correct order",
      "steps": "Order the implementation chronology"
    },
    "representations": {
      "edgeList": "Edge list",
      "nodeList": "Node list",
      "adjacencyMatrix": "Adjacency matrix",
      "adjacencyList": "Adjacency list"
    },
    "complexity": {
      "memory": "Memory",
      "add": "Add edge",
      "test": "Check adjacency",
      "neighbours": "Iterate neighbours"
    },
    "steps": {
      "identifyVertices": "Identify the vertices.",
      "identifyEdges": "Identify the edges.",
      "determineDirection": "Determine whether the graph is directed.",
      "determineWeights": "Determine whether edges are weighted.",
      "classifyGraph": "Classify the graph.",
      "readV": "Read |V|.",
      "readE": "Read |E|.",
      "createStorage": "Create the storage structure.",
      "insertEdges": "Insert every edge.",
      "verify": "Verify the neighbourhoods.",
      "createMarked": "Create the marked array.",
      "markVertex": "Mark the current vertex.",
      "iterateNeighbours": "Iterate through neighbours.",
      "storePredecessor": "Store edgeTo.",
      "recursiveCall": "Call DFS on the neighbour.",
      "backtrack": "Return to the previous call.",
      "createStack": "Create the Stack.",
      "pushStart": "Push the starting vertex.",
      "popVertex": "Pop a vertex.",
      "pushNeighbours": "Push unvisited neighbours.",
      "createQueue": "Create the Queue.",
      "markStart": "Mark the start as discovered.",
      "enqueueStart": "Enqueue the start.",
      "dequeue": "Remove the Queue front.",
      "enqueueNeighbours": "Enqueue unvisited neighbours.",
      "chooseStart": "Choose a starting vertex.",
      "markStartPrim": "Mark the start.",
      "insertFrontier": "Insert frontier edges.",
      "removeMinimum": "Remove the minimum edge.",
      "rejectCycle": "Reject a cycle-forming edge.",
      "addVertex": "Add the new vertex.",
      "singleTrees": "Create one tree per vertex.",
      "sortEdges": "Sort the edges.",
      "takeEdge": "Take the next edge.",
      "testComponents": "Test the components.",
      "unionComponents": "Merge the components.",
      "stopVMinusOne": "Stop after V-1 edges.",
      "infinity": "Initialize distTo to ∞.",
      "startZero": "Set distTo[s] to 0.",
      "insertStart": "Insert s into the priority queue.",
      "extractMin": "Extract the minimum distance.",
      "relaxEdges": "Relax outgoing edges.",
      "updatePriority": "Update the priority."
    },
    "modules": {
      "definitions": {
        "name": "Definitions",
        "title": "Fundamental graph vocabulary",
        "intro": "A graph G = (V,E) consists of vertices V and edges E.",
        "cards": [
          [
            "Directed and undirected",
            "In directed graphs (v,w) and (w,v) differ."
          ],
          [
            "Path and cycle",
            "A path is a sequence of connected vertices; a cycle returns to its start."
          ],
          [
            "Connectivity",
            "A connected graph has a path between every vertex pair."
          ],
          [
            "Tree and forest",
            "A tree is connected and acyclic; a spanning tree contains all vertices."
          ],
          [
            "Loops and parallel edges",
            "A self-loop joins a vertex to itself."
          ],
          [
            "Density and bipartition",
            "Density measures existing possible edges; bipartite graphs use two sets."
          ]
        ],
        "revision": [
          "G = (V,E).",
          "Degree counts incident edges.",
          "A tree is connected and acyclic.",
          "A spanning forest covers all components.",
          "|E| ≤ |V|(|V|-1)/2 for simple undirected graphs."
        ],
        "question": "What is a sequence of vertices connected by edges?",
        "options": [
          [
            "path",
            "A path"
          ],
          [
            "degree",
            "Degree"
          ],
          [
            "matrix",
            "A matrix"
          ]
        ],
        "answerLabel": "A path"
      },
      "representations": {
        "name": "Data structures",
        "title": "Representing a graph in memory",
        "intro": "The chapter compares edge lists, node lists, adjacency matrices and adjacency lists.",
        "cards": [
          [
            "Edge list",
            "Stores endpoints; neighbours may require scanning all edges."
          ],
          [
            "Node list",
            "Stores each adjacency count followed by neighbours."
          ],
          [
            "Adjacency matrix",
            "|V|×|V|, edge test O(1), suitable for dense graphs."
          ],
          [
            "Adjacency list",
            "Memory O(V+E), neighbour traversal O(deg(v))."
          ]
        ],
        "revision": [
          "Edge list: O(E).",
          "Adjacency matrix: O(V²).",
          "Adjacency list: O(V+E).",
          "Matrix for dense graphs.",
          "List for sparse graphs."
        ],
        "question": "Which representation suits a dense graph?",
        "options": [
          [
            "matrix",
            "Adjacency matrix"
          ],
          [
            "edge",
            "Edge list only"
          ],
          [
            "stack",
            "Stack"
          ]
        ],
        "answerLabel": "Adjacency matrix"
      },
      "dfsRecursive": {
        "name": "Recursive DFS",
        "title": "Recursive depth-first search",
        "intro": "Mark a vertex, visit unmarked neighbours and return through the call stack.",
        "cards": [
          [
            "Principle",
            "Follow one branch deeply, then backtrack."
          ],
          [
            "marked",
            "Prevents recursion through cycles."
          ],
          [
            "edgeTo",
            "Stores predecessors for paths."
          ],
          [
            "Components",
            "Restart DFS from unmarked vertices."
          ]
        ],
        "revision": [
          "Mark before neighbours.",
          "Call stack acts as Stack.",
          "edgeTo[w] = v before DFS(w).",
          "One DFS visits one component.",
          "O(V+E), memory O(V)."
        ],
        "question": "Which structure carries recursive DFS?",
        "options": [
          [
            "callStack",
            "The call stack"
          ],
          [
            "queue",
            "A Queue"
          ],
          [
            "matrix",
            "A matrix"
          ]
        ],
        "answerLabel": "The call stack"
      },
      "dfsIterative": {
        "name": "Iterative DFS",
        "title": "Iterative depth-first search",
        "intro": "Recursion is replaced with an explicit Stack.",
        "cards": [
          [
            "LIFO Stack",
            "Last inserted, first removed."
          ],
          [
            "Order",
            "Neighbour order affects traversal."
          ],
          [
            "Marking",
            "One slide variant marks on removal."
          ],
          [
            "Applications",
            "Connectivity, paths and components."
          ]
        ],
        "revision": [
          "Push start.",
          "Pop and mark.",
          "Push unvisited neighbours.",
          "edgeTo stores the search tree.",
          "O(V+E), memory O(V)."
        ],
        "question": "Which structure does iterative DFS use?",
        "options": [
          [
            "stack",
            "std::stack"
          ],
          [
            "queue",
            "std::queue"
          ],
          [
            "heap",
            "Min-heap"
          ]
        ],
        "answerLabel": "std::stack"
      },
      "bfs": {
        "name": "BFS",
        "title": "Iterative breadth-first search",
        "intro": "BFS uses a Queue and explores level by level.",
        "cards": [
          [
            "FIFO Queue",
            "First discovered, first processed."
          ],
          [
            "Levels",
            "Distance k before distance k+1."
          ],
          [
            "distance",
            "distance[w] = distance[v] + 1."
          ],
          [
            "Shortest paths",
            "In unweighted graphs BFS minimizes edge count."
          ]
        ],
        "revision": [
          "Mark on discovery.",
          "FIFO Queue.",
          "edgeTo reconstructs paths.",
          "Distances count edges.",
          "O(V+E), memory O(V)."
        ],
        "question": "How does BFS explore?",
        "options": [
          [
            "depth",
            "In depth"
          ],
          [
            "level",
            "Level by level"
          ],
          [
            "weight",
            "By weight"
          ]
        ],
        "answerLabel": "Level by level"
      },
      "prim": {
        "name": "Prim",
        "title": "Prim’s algorithm",
        "intro": "Prim adds the lightest frontier edge leading to a new vertex.",
        "cards": [
          [
            "Condition",
            "Undirected, weighted, connected."
          ],
          [
            "marked",
            "Marks MST vertices."
          ],
          [
            "Frontier edges",
            "Min-priority queue."
          ],
          [
            "Stop",
            "MST has |V|-1 edges."
          ]
        ],
        "revision": [
          "Choose start.",
          "Insert frontier edges.",
          "Remove minimum edge.",
          "Reject internal edge.",
          "Slides: O(E log E)."
        ],
        "question": "Which edge does Prim choose?",
        "options": [
          [
            "frontier",
            "The lightest frontier edge"
          ],
          [
            "global",
            "Any edge"
          ],
          [
            "largest",
            "The heaviest edge"
          ]
        ],
        "answerLabel": "The lightest frontier edge"
      },
      "kruskal": {
        "name": "Kruskal",
        "title": "Kruskal’s algorithm",
        "intro": "Kruskal sorts edges and joins different components.",
        "cards": [
          [
            "Start",
            "Every vertex is a tree."
          ],
          [
            "Sorting",
            "Lowest weights first."
          ],
          [
            "Union-Find",
            "Tests component membership."
          ],
          [
            "Stop",
            "After |V|-1 edges."
          ]
        ],
        "revision": [
          "Create V components.",
          "Sort edges.",
          "Accept without cycle.",
          "Merge with Union-Find.",
          "Stop after V-1."
        ],
        "question": "What happens first?",
        "options": [
          [
            "sort",
            "Sort edges by weight"
          ],
          [
            "start",
            "Choose a start vertex"
          ],
          [
            "bfs",
            "Run BFS"
          ]
        ],
        "answerLabel": "Sort edges by weight"
      },
      "dijkstra": {
        "name": "Dijkstra",
        "title": "Dijkstra’s algorithm",
        "intro": "Dijkstra computes a shortest-path tree with positive weights.",
        "cards": [
          [
            "distTo",
            "Best known distance."
          ],
          [
            "Relaxation",
            "Improves a target with a smaller candidate."
          ],
          [
            "edgeTo",
            "Stores the best edge."
          ],
          [
            "Priority",
            "Full path cost from s."
          ]
        ],
        "revision": [
          "Initialize ∞, start 0.",
          "Extract minimum.",
          "Relax outgoing edges.",
          "Update data and priority.",
          "O(E log V), memory O(V)."
        ],
        "question": "Which condition applies?",
        "options": [
          [
            "positive",
            "Positive weights"
          ],
          [
            "negative",
            "Negative weights"
          ],
          [
            "unweighted",
            "Unweighted graph"
          ]
        ],
        "answerLabel": "Positive weights"
      }
    },
    "graphNames": {
      "chain": "Simple chain",
      "tree": "Tree",
      "cycles": "Graph with cycles",
      "disconnected": "Disconnected graph",
      "complex": "Complex graph",
      "triangle": "Weighted triangle",
      "weighted-small": "Simple weighted graph",
      "weighted-medium": "Intermediate weighted graph",
      "weighted-complex": "Complex weighted graph",
      "directed-simple": "Simple digraph",
      "directed-medium": "Intermediate digraph",
      "directed-complex": "Complex digraph"
    }
  }
};
