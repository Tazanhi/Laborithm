import { recursiveDfs } from "./algorithms/dfs-recursive.js";
import { iterativeDfs } from "./algorithms/dfs-iterative.js";
import { bfs } from "./algorithms/bfs.js";
import { prim } from "./algorithms/prim.js";
import { kruskal } from "./algorithms/kruskal.js";
import { dijkstra } from "./algorithms/dijkstra.js";
import { bipartite, connectedComponents, density, displayDistance, emptyState, vertices } from "./algorithms/utils.js";
import { categories, graphLessons, lessonSections, practicalProjects } from "./data/catalog.js";
import { cpp } from "./data/cpp.js";
import { modules } from "./data/config.js";
import { getGraph, getGraphs } from "./data/graphs.js";
import { platformTranslations } from "./data/platform-translations.js";
import { localize, quizBank } from "./data/quiz-bank.js";
import { adjacencyList, adjacencyMatrix, edgeList, nodeList, representationComplexities } from "./data/representations.js";
import { translations } from "./data/translations.js";
import { drawGraph } from "./renderer.js";
import { move, shuffle } from "./quiz-utils.js";
import { markSection, saveQuiz, setLanguage, state, stop } from "./state.js";

export function initialize() {
  document.documentElement.lang = state.language;
  document.getElementById("app").innerHTML = shell();
  bindGlobal();
  buildSimulation();
  resetQuiz();
  render();
}

function shell() {
  return `
    <header class="topbar">
      <button id="brand" class="brand" type="button">
        <span class="brand-mark">L</span>
        <strong>Laborithm</strong>
      </button>
      <nav id="main-nav" class="main-nav"></nav>
      <label class="language-control">
        <select id="language">
          <option value="fr">FR-FR</option>
          <option value="de">DE-DE</option>
          <option value="en">EN-EN</option>
        </select>
      </label>
    </header>
    <main id="main-content"></main>
    <footer>Laborithm · Algorithmus für Algorithmus</footer>
  `;
}

function bindGlobal() {
  document.getElementById("brand").addEventListener("click", () => navigate("home"));
  document.getElementById("language").addEventListener("change", event => {
    setLanguage(event.target.value);
    document.documentElement.lang = state.language;
    stop();
    buildSimulation();
    render();
  });
}

function ui() {
  return platformTranslations[state.language];
}

function contentText() {
  return translations[state.language];
}

function moduleText() {
  return contentText().modules[state.module];
}

function moduleConfig() {
  return modules[state.module];
}

function currentGraph() {
  const set = moduleConfig().graphSet;
  return getGraph(set, state.graphIds[set]);
}

function navigate(view) {
  state.view = view;
  stop();
  render();
}

function render() {
  const lessonContent = document.querySelector(".lesson-content");
  const sidebar = document.querySelector(".learning-sidebar");
  const lessonScrollTop = lessonContent?.scrollTop ?? 0;
  const sidebarScrollTop = sidebar?.scrollTop ?? 0;

  renderTopNavigation();
  document.getElementById("language").value = state.language;
  const main = document.getElementById("main-content");

  if (state.view === "home") main.innerHTML = homeView();
  if (state.view === "learn") main.innerHTML = learnView();
  if (state.view === "progress") main.innerHTML = progressView();

  bindViewEvents();

  requestAnimationFrame(() => {
    const nextLessonContent = document.querySelector(".lesson-content");
    const nextSidebar = document.querySelector(".learning-sidebar");

    if (nextLessonContent) {
      nextLessonContent.scrollTop = lessonScrollTop;
    }

    if (nextSidebar) {
      nextSidebar.scrollTop = sidebarScrollTop;
    }
  });
}

function renderTopNavigation() {
  const nav = document.getElementById("main-nav");
  nav.innerHTML = ["home", "learn", "progress"].map(view => `
    <button type="button" data-view="${view}" class="${state.view === view ? "active" : ""}">
      <span>${view === "home" ? "⌂" : view === "learn" ? "◉" : "▥"}</span>
      ${ui().nav[view]}
    </button>
  `).join("");
  nav.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => navigate(button.dataset.view));
  });
}

function homeView() {
  return `
    <section class="landing-hero">
      <div class="landing-copy">
        <span class="pill">${ui().home.badge}</span>
        <h1>${ui().home.titleStart}<br><span>${ui().home.titleAccent}</span><br>${ui().home.titleEnd}</h1>
        <p>${ui().home.description}</p>
        <div class="landing-actions">
          <button id="start-learning" class="primary large" type="button">${ui().home.start} →</button>
          <button id="open-progress" class="secondary large" type="button">◔ ${ui().home.progress}</button>
        </div>
      </div>
      <div class="landing-graph" aria-hidden="true">
        <svg viewBox="0 0 480 360">
          <line x1="85" y1="100" x2="240" y2="55"></line>
          <line x1="240" y1="55" x2="385" y2="120"></line>
          <line x1="85" y1="100" x2="150" y2="265"></line>
          <line x1="150" y1="265" x2="330" y2="285"></line>
          <line x1="385" y1="120" x2="330" y2="285"></line>
          <line x1="240" y1="55" x2="330" y2="285"></line>
          <circle cx="85" cy="100" r="28"></circle>
          <circle cx="240" cy="55" r="28"></circle>
          <circle cx="385" cy="120" r="28"></circle>
          <circle cx="150" cy="265" r="28"></circle>
          <circle cx="330" cy="285" r="28"></circle>
        </svg>
      </div>
    </section>
    <section class="catalog-preview">
      <div class="section-heading">
        <span class="eyebrow">${ui().home.categoriesTitle}</span>
        <h2>${ui().home.categoriesTitle}</h2>
        <p>${ui().home.categoriesText}</p>
      </div>
      <div class="category-grid">
        ${categories.map(category => categoryCard(category)).join("")}
      </div>
    </section>
  `;
}

function categoryCard(category) {
  const progress = category.id === "graphs" ? categoryProgress() : 0;
  return `
    <article class="category-card ${category.enabled ? "enabled" : "disabled"}">
      <div class="category-icon">${category.icon}</div>
      <div>
        <h3>${ui().categories[category.id]}</h3>
        <p>${category.enabled ? graphLessons.length + " " + ui().lessons.toLowerCase() : ui().status.soon}</p>
      </div>
      <span class="category-badge">${category.enabled ? progress + "%" : ui().status.soon}</span>
    </article>
  `;
}

function learnView() {
  markSection(state.module, state.section);
  return `
    <section class="learning-shell">
      <aside class="learning-sidebar">
        <div class="sidebar-card">
          <h2>${ui().home.categoriesTitle}</h2>
          ${categories.map(category => `
            <button type="button" data-category="${category.id}" class="category-row ${state.category === category.id ? "active" : ""}" ${category.enabled ? "" : "disabled"}>
              <span class="category-symbol">${category.icon}</span>
              <span>${ui().categories[category.id]}</span>
              <b>${category.enabled ? (state.category === category.id ? ui().status.active : categoryProgress() + "%") : ui().status.soon}</b>
            </button>
          `).join("")}
        </div>
        <div class="sidebar-card lesson-card">
          <label>
            <span>${ui().chooseLesson}</span>
            <select id="lesson-select">
              ${graphLessons.map(id => `<option value="${id}">${contentText().modules[id].name}</option>`).join("")}
            </select>
          </label>
          <h2>${moduleText().name}</h2>
          <div class="lesson-menu">
            ${lessonSections.map(section => `
              <button type="button" data-section="${section.id}" class="${state.section === section.id ? "active" : ""}">
                <span>${section.icon}</span>
                ${ui().sectionNames[section.id]}
              </button>
            `).join("")}
          </div>
          <div class="lesson-progress">
            <div><span>${ui().lessonProgress}</span><strong>${lessonProgress(state.module)}%</strong></div>
            <div class="progress-track"><span style="width:${lessonProgress(state.module)}%"></span></div>
          </div>
        </div>
      </aside>
      <section class="lesson-content">
        ${lessonSectionView()}
      </section>
    </section>
  `;
}

function lessonSectionView() {
  if (state.section === "course") return courseView();
  if (state.section === "visualization") return visualizationView();
  if (state.section === "code") return codeView();
  if (state.section === "complexity") return complexityView();
  if (state.section === "quiz") return quizView();
  if (state.section === "revision") return revisionView();
  return projectView();
}

function lessonHeading(label = null) {
  return `
    <div class="section-heading lesson-heading">
      <span class="eyebrow">${label ?? ui().sectionNames[state.section]}</span>
      <h1>${moduleText().title}</h1>
      <p>${moduleText().intro}</p>
    </div>
  `;
}

function courseView() {
  const cards = moduleText().cards;
  const slideIndex = Math.min(state.courseSlide, cards.length - 1);
  const [title, body] = cards[slideIndex];

  return `
    <section class="compact-section course-screen">
      ${lessonHeading()}
      <article class="course-slide">
        <div class="course-slide-number">
          ${String(slideIndex + 1).padStart(2, "0")}
          <span>/ ${String(cards.length).padStart(2, "0")}</span>
        </div>
        <div class="course-slide-content">
          <h2>${title}</h2>
          <p>${body}</p>
        </div>
      </article>

      <div class="course-slide-navigation">
        <button
          id="course-previous"
          type="button"
          ${slideIndex === 0 ? "disabled" : ""}
        >
          ← ${ui().visualization.previous}
        </button>

        <div class="course-dots">
          ${cards.map((_, index) => `
            <button
              type="button"
              data-course-slide="${index}"
              class="${index === slideIndex ? "active" : ""}"
              aria-label="${index + 1}"
            ></button>
          `).join("")}
        </div>

        ${slideIndex === cards.length - 1
          ? `<button class="primary" data-go-section="visualization" type="button">${ui().continue} → ${ui().sectionNames.visualization}</button>`
          : `<button id="course-next" class="primary" type="button">${ui().continue} →</button>`
        }
      </div>
    </section>
  `;
}

function visualizationView() {
  if (moduleConfig().kind === "definitions") return definitionsView();
  if (moduleConfig().kind === "representations") return representationsView();
  return algorithmView();
}

function graphSelectors() {
  const graph = currentGraph();
  const graphChoices = getGraphs(moduleConfig().graphSet);
  return `
    <div class="graph-selectors">
      <label><span>${ui().graphControls.graph}</span><select id="graph-select">
        ${graphChoices.map(item => `<option value="${item.id}">${contentText().labels.level} ${item.level} · ${contentText().graphNames[item.id] ?? item.id}</option>`).join("")}
      </select></label>
      ${moduleConfig().start ? `<label><span>${ui().graphControls.start}</span><select id="start-select">
        ${vertices(graph).map(vertex => `<option value="${vertex}">${vertex}</option>`).join("")}
      </select></label>` : ""}
    </div>
  `;
}

function definitionsView() {
  const graph = currentGraph();
  const degrees = Object.fromEntries(vertices(graph).map(vertex => [vertex, graph.edges.filter(edge => edge.from === vertex || edge.to === vertex).length]));
  return `
    ${lessonHeading()}
    ${graphSelectors()}
    <div class="visual-layout">
      <div class="graph-panel"><svg id="graph-svg" viewBox="0 0 660 360"></svg></div>
      <div class="data-column">
        ${dataCard(contentText().labels.degree, Object.entries(degrees).map(([key,value]) => `${key}:${value}`))}
        ${dataCard(contentText().labels.connected, connectedComponents(graph).map(group => `{${group.join(",")}}`))}
        ${dataCard(contentText().labels.density, [(density(graph) * 100).toFixed(1) + "%"])}
        ${dataCard(contentText().labels.bipartite, [bipartite(graph) ? contentText().labels.yes : contentText().labels.no])}
      </div>
    </div>
  `;
}

function representationsView() {
  return `
    ${lessonHeading()}
    ${graphSelectors()}
    <div class="representation-tabs">
      ${Object.entries(contentText().representations).map(([id,label]) => `<button type="button" data-representation="${id}" class="${state.representation === id ? "active" : ""}">${label}</button>`).join("")}
    </div>
    <div class="visual-layout">
      <div class="graph-panel"><svg id="graph-svg" viewBox="0 0 660 360"></svg></div>
      <div class="representation-output">${representationOutput()}</div>
    </div>
  `;
}

function representationOutput() {
  const graph = currentGraph();
  if (state.representation === "edgeList") return `<pre>${escapeHtml(JSON.stringify(edgeList(graph)))}</pre>`;
  if (state.representation === "nodeList") return `<pre>${escapeHtml(JSON.stringify(nodeList(graph)))}</pre>`;
  if (state.representation === "adjacencyList") return `<div class="vertical-list">${Object.entries(adjacencyList(graph)).map(([vertex, neighbours]) => `<span><strong>${vertex}</strong> → { ${neighbours.join(", ")} }</span>`).join("")}</div>`;
  const result = adjacencyMatrix(graph);
  return `<div class="table-scroll"><table class="matrix"><thead><tr><th></th>${result.vertices.map(v => `<th>${v}</th>`).join("")}</tr></thead><tbody>${result.matrix.map((row,index) => `<tr><th>${result.vertices[index]}</th>${row.map(value => `<td>${value}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function algorithmView() {
  const step = state.states[state.step];
  return `
    <section class="compact-section visualization-screen">
      ${lessonHeading()}
      ${graphSelectors()}

      <div class="sim-controls sim-controls-top">
        <button id="reset" type="button">${ui().visualization.reset}</button>
        <button id="previous" type="button">${ui().visualization.previous}</button>
        <button id="play" class="primary" type="button">${state.playing ? ui().visualization.pause : ui().visualization.play}</button>
        <button id="next" type="button">${ui().visualization.next}</button>
        <span class="simulation-counter">${state.step + 1} / ${state.states.length}</span>
      </div>

      <div class="visual-layout">
        <div class="graph-panel">
          <svg id="graph-svg" viewBox="0 0 660 360"></svg>
        </div>
        <div class="data-column">
          ${dataCard(ui().visualization.current, [step.current ?? "—"])}
          ${dataCard(ui().visualization.visited, step.visited)}
          ${dataCard(ui().visualization.structure, step.structure)}
          ${dataCard(ui().visualization.selected, step.selected)}
          ${dataCard(ui().visualization.considered, [step.considered ?? "—"])}
          ${dataCard(ui().visualization.rejected, step.rejected)}
          ${dataCard(ui().visualization.candidates, step.candidates)}
          ${mapCard(ui().visualization.distances, step.distances, true)}
          ${mapCard(ui().visualization.edgeTo, step.edgeTo, false)}
          ${dataCard(ui().visualization.components, (step.components ?? []).map(group => `{${group.join(",")}}`))}
          ${["prim","kruskal"].includes(state.module) ? dataCard(ui().visualization.total, [String(step.total)]) : ""}
          <p class="status-message" aria-live="polite">${step.message}</p>
        </div>
      </div>
    </section>
  `;
}

function codeView() {
  return `
    ${lessonHeading(ui().explainedCode)}
    <div class="code-explainer">
      <div class="code-shell">
        <div class="code-toolbar"><span>${state.module}.cpp</span><button id="copy-code" type="button">${ui().copy}</button></div>
        <pre><code>${escapeHtml(cpp[state.module])}</code></pre>
        <p id="copy-feedback" class="feedback"></p>
      </div>
      <aside class="explanation-panel">
        <h2>${ui().explainedCode}</h2>
        <p>${ui().codeLead}</p>
        ${moduleText().cards.slice(0, 4).map(([title, body], index) => `<div class="explanation-step"><span>${index + 1}</span><div><h3>${title}</h3><p>${body}</p></div></div>`).join("")}
      </aside>
    </div>
  `;
}

function complexityView() {
  if (state.module === "representations") {
    return `
      ${lessonHeading()}
      <div class="table-scroll">
        <table class="complexity-table">
          <thead><tr><th>${contentText().labels.representation}</th><th>${contentText().complexity.memory}</th><th>${contentText().complexity.add}</th><th>${contentText().complexity.test}</th><th>${contentText().complexity.neighbours}</th></tr></thead>
          <tbody>${representationComplexities.map(row => `<tr><th>${contentText().representations[row.id]}</th><td>${row.memory}</td><td>${row.add}</td><td>${row.test}</td><td>${row.neighbours}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    `;
  }
  return `
    ${lessonHeading()}
    <div class="metrics">
      <article><span>Time</span><strong>${moduleConfig().time}</strong></article>
      <article><span>Space</span><strong>${moduleConfig().space}</strong></article>
      <article><span>Graph</span><strong>${moduleConfig().graphSet}</strong></article>
    </div>
    <article class="complexity-note">${moduleText().revision.map(item => `<p>• ${item}</p>`).join("")}</article>
  `;
}

function quizView() {
  const questions = quizBank[state.module];
  if (state.quiz.finished) return quizResultView(questions);
  const question = questions[state.quiz.index];
  const progress = ((state.quiz.index + 1) / questions.length) * 100;
  return `
    ${lessonHeading(ui().quiz.title)}
    <section class="quiz-player">
      <div class="quiz-topline">
        <span class="quiz-domain">${ui().quiz.types[question.domain]}</span>
        <strong>${ui().quiz.question} ${state.quiz.index + 1} ${ui().quiz.of} ${questions.length}</strong>
      </div>
      <div class="progress-track quiz-progress"><span style="width:${progress}%"></span></div>
      <article class="single-question">
        <h2>${localize(question.prompt, state.language)}</h2>
        ${questionInput(question)}
        <p id="quiz-feedback" class="quiz-feedback ${state.quiz.checked ? (state.quiz.correct ? "success" : "error") : ""}">
          ${state.quiz.checked ? `${state.quiz.correct ? ui().quiz.correct : ui().quiz.incorrect} ${localize(question.explanation, state.language)}` : ""}
        </p>
      </article>
      <div class="quiz-actions">
        <button id="quiz-previous" type="button" ${state.quiz.index === 0 ? "disabled" : ""}>← ${ui().quiz.previous}</button>
        ${state.quiz.checked
          ? `<button id="quiz-next" class="primary" type="button">${state.quiz.index === questions.length - 1 ? ui().quiz.finish : ui().quiz.next} →</button>`
          : `<button id="quiz-check" class="primary" type="button">${ui().quiz.check}</button>`
        }
      </div>
    </section>
  `;
}

function questionInput(question) {
  if (question.type === "single") {
    return `<div class="answer-options">${question.options.map(option => `
      <label class="${state.quiz.answer === option.id ? "selected" : ""}">
        <input type="radio" name="quiz-answer" value="${option.id}" ${state.quiz.answer === option.id ? "checked" : ""} ${state.quiz.checked ? "disabled" : ""}>
        <span>${localize(option.label, state.language)}</span>
      </label>
    `).join("")}</div>`;
  }
  if (question.type === "numeric") {
    return `<label class="numeric-answer"><span>${ui().quiz.types.exercise}</span><input id="numeric-answer" inputmode="decimal" value="${state.quiz.answer ?? ""}" ${state.quiz.checked ? "disabled" : ""}></label>`;
  }
  const orderedItems = state.quiz.order;
  return `<div class="order-question">${orderedItems.map((itemId, index) => {
    const item = question.items.find(entry => entry.id === itemId);
    return `<div class="order-item"><span>${index + 1}. ${escapeHtml(localize(item.label, state.language))}</span><div>
      <button type="button" data-order-index="${index}" data-order-direction="-1" ${state.quiz.checked ? "disabled" : ""} aria-label="${ui().quiz.moveUp}">↑</button>
      <button type="button" data-order-index="${index}" data-order-direction="1" ${state.quiz.checked ? "disabled" : ""} aria-label="${ui().quiz.moveDown}">↓</button>
    </div></div>`;
  }).join("")}</div>`;
}

function quizResultView(questions) {
  const percent = Math.round((state.quiz.score / questions.length) * 100);
  const best = state.progress[state.module]?.bestQuiz ?? percent;
  return `
    ${lessonHeading(ui().quiz.completed)}
    <section class="quiz-result">
      <div class="result-ring" style="--score:${percent}"><strong>${percent}%</strong></div>
      <h2>${ui().quiz.score}: ${state.quiz.score}/${questions.length}</h2>
      <p>${ui().quiz.best}: ${best}%</p>
      <div>
        <button id="quiz-restart" class="primary" type="button">${ui().quiz.restart}</button>
        <button data-go-section="revision" type="button">${ui().continue} → ${ui().sectionNames.revision}</button>
      </div>
    </section>
  `;
}

function revisionView() {
  return `
    ${lessonHeading()}
    <article class="revision-sheet">
      <header><span>${moduleText().name}</span><strong>${moduleConfig().time}</strong></header>
      <ol>${moduleText().revision.map(item => `<li>${item}</li>`).join("")}</ol>
    </article>
  `;
}

function projectView() {
  const project = practicalProjects[state.module][state.language];
  return `
    ${lessonHeading()}
    <article class="project-card">
      <span class="project-badge">${ui().sectionNames.project}</span>
      <h2>${project.title}</h2>
      <h3>${ui().project.objective}</h3>
      <p>${project.brief}</p>
      <h3>${ui().project.tasks}</h3>
      <ol>${project.tasks.map(task => `<li>${task}</li>`).join("")}</ol>
      <div class="project-tech"><span>C++17</span><span>${moduleText().name}</span><span>Terminal</span></div>
    </article>
  `;
}

function progressView() {
  const overall = categoryProgress();
  return `
    <section class="progress-page">
      <div class="section-heading">
        <span class="eyebrow">${ui().nav.progress}</span>
        <h1>${ui().progress.title}</h1>
        <p>${ui().progress.description}</p>
      </div>
      <article class="overall-progress">
        <div><span>${ui().progress.overall}</span><strong>${overall}%</strong></div>
        <div class="progress-track"><span style="width:${overall}%"></span></div>
      </article>
      <div class="progress-grid">
        ${graphLessons.map(id => {
          const data = state.progress[id] ?? { sections: [], bestQuiz: 0 };
          return `<article class="progress-card">
            <div><span>${contentText().modules[id].name}</span><strong>${lessonProgress(id)}%</strong></div>
            <p>${ui().progress.completedSections}: ${data.sections.length}/${lessonSections.length}</p>
            <p>${ui().progress.bestQuiz}: ${data.bestQuiz || 0}%</p>
            <button type="button" data-open-lesson="${id}">${ui().continue} →</button>
          </article>`;
        }).join("")}
      </div>
    </section>
  `;
}

function bindViewEvents() {
  document.getElementById("start-learning")?.addEventListener("click", () => navigate("learn"));
  document.getElementById("open-progress")?.addEventListener("click", () => navigate("progress"));

  document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      render();
    });
  });

  const lessonSelect = document.getElementById("lesson-select");
  if (lessonSelect) {
    lessonSelect.value = state.module;
    lessonSelect.addEventListener("change", event => openLesson(event.target.value));
  }

  document.querySelectorAll("[data-section]").forEach(button => {
    button.addEventListener("click", () => openSection(button.dataset.section));
  });

  document.querySelectorAll("[data-go-section]").forEach(button => {
    button.addEventListener("click", () => openSection(button.dataset.goSection));
  });

  document.getElementById("course-previous")?.addEventListener("click", () => {
    if (state.courseSlide > 0) {
      state.courseSlide -= 1;
      render();
    }
  });

  document.getElementById("course-next")?.addEventListener("click", () => {
    const lastIndex = moduleText().cards.length - 1;
    if (state.courseSlide < lastIndex) {
      state.courseSlide += 1;
      render();
    }
  });

  document.querySelectorAll("[data-course-slide]").forEach(button => {
    button.addEventListener("click", () => {
      state.courseSlide = Number(button.dataset.courseSlide);
      render();
    });
  });

  document.querySelectorAll("[data-open-lesson]").forEach(button => {
    button.addEventListener("click", () => {
      openLesson(button.dataset.openLesson);
      state.view = "learn";
      render();
    });
  });

  bindGraphEvents();
  bindSimulationEvents();
  bindCodeEvents();
  bindQuizEvents();
}

function openLesson(moduleId) {
  state.module = moduleId;
  state.section = "course";
  state.courseSlide = 0;
  state.start = "A";
  state.representation = "edgeList";
  stop();
  buildSimulation();
  resetQuiz();
  render();
}

function openSection(sectionId) {
  state.section = sectionId;
  if (sectionId === "course") {
    state.courseSlide = 0;
  }
  stop();
  if (sectionId === "quiz") resetQuiz();
  render();
}

function bindGraphEvents() {
  const graphSelect = document.getElementById("graph-select");
  if (graphSelect) {
    graphSelect.value = state.graphIds[moduleConfig().graphSet];
    graphSelect.addEventListener("change", event => {
      state.graphIds[moduleConfig().graphSet] = event.target.value;
      state.start = vertices(currentGraph())[0];
      stop();
      buildSimulation();
      render();
    });
  }
  const startSelect = document.getElementById("start-select");
  if (startSelect) {
    startSelect.value = state.start;
    startSelect.addEventListener("change", event => {
      state.start = event.target.value;
      stop();
      buildSimulation();
      render();
    });
  }
  document.querySelectorAll("[data-representation]").forEach(button => {
    button.addEventListener("click", () => {
      state.representation = button.dataset.representation;
      render();
    });
  });
  const svg = document.getElementById("graph-svg");
  if (svg) {
    const graphState = moduleConfig().kind === "algorithm" ? state.states[state.step] : emptyState();
    drawGraph(svg, currentGraph(), graphState);
  }
}

function bindSimulationEvents() {
  document.getElementById("reset")?.addEventListener("click", () => {
    stop();
    state.step = 0;
    render();
  });
  document.getElementById("previous")?.addEventListener("click", () => {
    stop();
    if (state.step > 0) state.step -= 1;
    render();
  });
  document.getElementById("next")?.addEventListener("click", () => {
    stop();
    advance();
  });
  document.getElementById("play")?.addEventListener("click", () => {
    if (state.playing) {
      stop();
      render();
      return;
    }
    state.playing = true;
    render();
    state.timer = setInterval(() => {
      if (state.step >= state.states.length - 1) {
        stop();
        render();
        return;
      }
      state.step += 1;
      render();
    }, 1050);
  });
}

function bindCodeEvents() {
  document.getElementById("copy-code")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cpp[state.module]);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = cpp[state.module];
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    document.getElementById("copy-feedback").textContent = ui().copied;
  });
}

function bindQuizEvents() {
  const questions = quizBank[state.module];
  if (!questions || state.section !== "quiz") return;
  if (state.quiz.finished) {
    document.getElementById("quiz-restart")?.addEventListener("click", resetQuizAndRender);
    return;
  }
  const question = questions[state.quiz.index];

  document.querySelectorAll('input[name="quiz-answer"]').forEach(input => {
    input.addEventListener("change", () => {
      state.quiz.answer = input.value;
      render();
    });
  });

  document.getElementById("numeric-answer")?.addEventListener("input", event => {
    state.quiz.answer = event.target.value;
  });

  document.querySelectorAll("[data-order-index]").forEach(button => {
    button.addEventListener("click", () => {
      state.quiz.order = move(state.quiz.order, Number(button.dataset.orderIndex), Number(button.dataset.orderDirection));
      render();
    });
  });

  document.getElementById("quiz-check")?.addEventListener("click", () => checkQuizAnswer(question));
  document.getElementById("quiz-previous")?.addEventListener("click", () => {
    if (state.quiz.index > 0) {
      state.quiz.index -= 1;
      prepareQuestion();
      render();
    }
  });
  document.getElementById("quiz-next")?.addEventListener("click", () => {
    if (state.quiz.index === questions.length - 1) {
      state.quiz.finished = true;
      const percent = Math.round((state.quiz.score / questions.length) * 100);
      saveQuiz(state.module, percent);
    } else {
      state.quiz.index += 1;
      prepareQuestion();
    }
    render();
  });
}

function checkQuizAnswer(question) {
  if (question.type !== "order" && (state.quiz.answer === null || String(state.quiz.answer).trim() === "")) {
    document.getElementById("quiz-feedback").textContent = ui().quiz.answerRequired;
    return;
  }

  let correct = false;
  if (question.type === "single") correct = state.quiz.answer === question.answer;
  if (question.type === "numeric") correct = normalizeNumber(state.quiz.answer) === normalizeNumber(question.answer);
  if (question.type === "order") correct = state.quiz.order.join("|") === question.answer.join("|");

  state.quiz.checked = true;
  state.quiz.correct = correct;
  state.quiz.results[question.id] = correct;
  state.quiz.score = Object.values(state.quiz.results).filter(Boolean).length;
  render();
}

function normalizeNumber(value) {
  return String(value).trim().replace(",", ".");
}

function resetQuiz() {
  state.quiz = {
    index: 0,
    answer: null,
    order: [],
    checked: false,
    correct: false,
    score: 0,
    results: {},
    finished: false
  };
  prepareQuestion();
}

function resetQuizAndRender() {
  resetQuiz();
  render();
}

function prepareQuestion() {
  const question = quizBank[state.module][state.quiz.index];
  state.quiz.answer = null;
  state.quiz.checked = false;
  state.quiz.correct = false;
  state.quiz.order = question.type === "order" ? shuffle(question.items.map(item => item.id)) : [];
}

function buildSimulation() {
  state.step = 0;
  if (moduleConfig().kind !== "algorithm") {
    state.states = [];
    return;
  }
  const graph = currentGraph();
  const messages = messageFactory();
  if (state.module === "dfsRecursive") state.states = recursiveDfs(graph, state.start, messages);
  if (state.module === "dfsIterative") state.states = iterativeDfs(graph, state.start, messages);
  if (state.module === "bfs") state.states = bfs(graph, state.start, messages);
  if (state.module === "prim") state.states = prim(graph, state.start, messages);
  if (state.module === "kruskal") state.states = kruskal(graph, messages);
  if (state.module === "dijkstra") state.states = dijkstra(graph, state.start, messages);
}

function messageFactory() {
  const dictionaries = {
    fr: {
      ready: () => "Prêt à commencer.",
      enter: v => `Entrée dans DFS(${v}) : le sommet est marqué.`,
      leave: v => `Retour depuis DFS(${v}).`,
      visit: (v,a) => `${v} est traité. ${a.length ? `Ajout : ${a.join(", ")}.` : "Aucun nouveau sommet."}`,
      start: v => `${v} devient le premier sommet du MST.`,
      reject: e => `${e.id} est rejetée car elle créerait un cycle.`,
      acceptPrim: (e,v,total) => `${e.id} est acceptée ; ${v} rejoint l’arbre. Poids total : ${total}.`,
      acceptKruskal: (e,total) => `${e.id} est acceptée. Poids total : ${total}.`,
      settle: (v,d) => `${v} est fixé avec la distance ${d}.`,
      relax: (e,o,n) => `${e.id} améliore la distance de ${displayDistance(o)} à ${n}.`,
      keep: (e,o,n) => `${e.id} ne change pas ${displayDistance(o)} ; candidat ${n}.`,
      completed: () => "Algorithme terminé.",
      completedTotal: total => `Algorithme terminé. Poids total : ${total}.`
    },
    de: {
      ready: () => "Bereit.",
      enter: v => `Eintritt in DFS(${v}): Knoten markiert.`,
      leave: v => `Rückkehr aus DFS(${v}).`,
      visit: (v,a) => `${v} wird verarbeitet. ${a.length ? `Hinzugefügt: ${a.join(", ")}.` : "Kein neuer Knoten."}`,
      start: v => `${v} wird erster MST-Knoten.`,
      reject: e => `${e.id} wird wegen eines Zyklus verworfen.`,
      acceptPrim: (e,v,total) => `${e.id} wird akzeptiert; ${v} kommt in den Baum. Gesamt: ${total}.`,
      acceptKruskal: (e,total) => `${e.id} wird akzeptiert. Gesamt: ${total}.`,
      settle: (v,d) => `${v} wird mit Distanz ${d} festgelegt.`,
      relax: (e,o,n) => `${e.id} verbessert ${displayDistance(o)} auf ${n}.`,
      keep: (e,o,n) => `${e.id} ändert ${displayDistance(o)} nicht; Kandidat ${n}.`,
      completed: () => "Algorithmus beendet.",
      completedTotal: total => `Algorithmus beendet. Gesamtgewicht: ${total}.`
    },
    en: {
      ready: () => "Ready.",
      enter: v => `Enter DFS(${v}): vertex marked.`,
      leave: v => `Return from DFS(${v}).`,
      visit: (v,a) => `${v} is processed. ${a.length ? `Added: ${a.join(", ")}.` : "No new vertex."}`,
      start: v => `${v} becomes the first MST vertex.`,
      reject: e => `${e.id} is rejected because it would create a cycle.`,
      acceptPrim: (e,v,total) => `${e.id} is accepted; ${v} joins the tree. Total: ${total}.`,
      acceptKruskal: (e,total) => `${e.id} is accepted. Total: ${total}.`,
      settle: (v,d) => `${v} is settled at distance ${d}.`,
      relax: (e,o,n) => `${e.id} improves ${displayDistance(o)} to ${n}.`,
      keep: (e,o,n) => `${e.id} keeps ${displayDistance(o)}; candidate ${n}.`,
      completed: () => "Algorithm completed.",
      completedTotal: total => `Algorithm completed. Total weight: ${total}.`
    }
  };
  return dictionaries[state.language];
}

function advance() {
  if (state.step < state.states.length - 1) {
    state.step += 1;
    render();
  }
}

function dataCard(title, values) {
  if (!values || values.length === 0) return "";
  return `<article class="data-card"><h3>${title}</h3><div class="chip-list">${values.map(value => `<span>${escapeHtml(String(value))}</span>`).join("")}</div></article>`;
}

function mapCard(title, map, distances) {
  const entries = Object.entries(map ?? {});
  if (entries.length === 0) return "";
  return `<article class="data-card"><h3>${title}</h3><div class="vertical-list">${entries.map(([key,value]) => `<span><strong>${key}</strong> → ${distances ? displayDistance(value) : escapeHtml(String(value))}</span>`).join("")}</div></article>`;
}

function lessonProgress(moduleId) {
  const data = state.progress[moduleId] ?? { sections: [], bestQuiz: 0 };
  return Math.round((data.sections.length / lessonSections.length) * 100);
}

function categoryProgress() {
  const total = graphLessons.length * lessonSections.length;
  const completed = graphLessons.reduce((sum, id) => sum + (state.progress[id]?.sections?.length ?? 0), 0);
  return total ? Math.round((completed / total) * 100) : 0;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
