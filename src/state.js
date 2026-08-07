const savedProgress = JSON.parse(localStorage.getItem("laborithm-progress") || "{}");

export const state = {
  language: localStorage.getItem("laborithm-language") || "fr",
  view: "home",
  category: "graphs",
  module: "definitions",
  section: "course",
  graphIds: {
    unweighted: "chain",
    weightedUndirected: "triangle",
    weightedDirected: "directed-simple"
  },
  start: "A",
  representation: "edgeList",
  courseSlide: 0,
  states: [],
  step: 0,
  playing: false,
  timer: null,
  quiz: {
    index: 0,
    answer: null,
    order: [],
    checked: false,
    correct: false,
    score: 0,
    results: {},
    finished: false
  },
  progress: savedProgress
};

export function setLanguage(language) {
  state.language = language;
  localStorage.setItem("laborithm-language", language);
}

export function stop() {
  state.playing = false;
  if (state.timer !== null) {
    clearInterval(state.timer);
    state.timer = null;
  }
}

export function markSection(moduleId, sectionId) {
  state.progress[moduleId] ??= { sections: [], bestQuiz: 0 };
  if (!state.progress[moduleId].sections.includes(sectionId)) {
    state.progress[moduleId].sections.push(sectionId);
  }
  saveProgress();
}

export function saveQuiz(moduleId, score) {
  state.progress[moduleId] ??= { sections: [], bestQuiz: 0 };
  state.progress[moduleId].bestQuiz = Math.max(state.progress[moduleId].bestQuiz || 0, score);
  if (!state.progress[moduleId].sections.includes("quiz")) {
    state.progress[moduleId].sections.push("quiz");
  }
  saveProgress();
}

function saveProgress() {
  localStorage.setItem("laborithm-progress", JSON.stringify(state.progress));
}
