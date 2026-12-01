(() => {
  "use strict";

  const slideTitles = [
    "Capa",
    "Um problema que começa perto de nós",
    "Quem é o Aedes aegypti?",
    "Dengue: sintomas e cuidados",
    "Chikungunya: possíveis consequências",
    "Dengue e chikungunya",
    "Onde o mosquito se reproduz?",
    "Como prevenir",
    "Nossa ação na comunidade",
    "Conclusão",
  ];

  const speakerNotes = [
    "Apresente a proposta: conversar sobre prevenção com informação simples e atitudes possíveis. Convide a turma a observar a escola e a casa como espaços de cuidado coletivo. Edite os campos de escola, estudantes e município antes da apresentação.",
    "Explique que as duas doenças são virais e podem ser transmitidas pelo Aedes aegypti. O desenho mostra recipientes como exemplos, sem afirmar que exista foco na comunidade local. Evite informar números locais sem uma fonte municipal atualizada.",
    "Aponte as marcações brancas nas pernas e no dorso do mosquito. Guie o público pelas etapas: ovos, larvas, pupas e adulto. O desenvolvimento das fases jovens está ligado à presença de água em recipientes. Use as setas para revelar cada etapa.",
    "Leia alguns sintomas comuns e diferencie a lista de sinais de alerta. A dengue pode evoluir para formas graves. Havendo sinal de alerta, a orientação oficial é voltar imediatamente ao serviço de saúde. Não recomendar automedicação.",
    "Destaque febre, dor e inchaço articulares, cansaço e manchas na pele. O Ministério da Saúde descreve fases pós-aguda e crônica. Em algumas pessoas, as manifestações articulares podem durar meses. Procure um profissional de saúde diante de suspeita.",
    "Use as duas colunas para mostrar características que podem aparecer em cada doença. Há sintomas em comum, então o quadro não serve para autodiagnóstico. A avaliação e o diagnóstico devem ser feitos por profissionais de saúde.",
    "Convide o público a imaginar uma vistoria sem fazer suposições sobre o bairro. Passe pelos recipientes ilustrados e reforce que água acumulada pode criar condições para a reprodução. A inspeção deve incluir lugares menos visíveis.",
    "O checklist é interativo: clique nos itens para acompanhar a verificação durante a apresentação. A vistoria semanal de 10 minutos segue material do Ministério da Saúde. Produtos ou larvicidas não devem ser aplicados por conta própria em reservatórios de água para consumo.",
    "Apresente todos os números como metas propostas, não como resultados. Depois da atividade, os estudantes podem registrar público alcançado, medidas apresentadas e respostas às três perguntas de avaliação.",
    "Feche com o chamado para uma vistoria semanal e cuidado compartilhado. A prevenção pode contribuir para reduzir criadouros, mas não elimina sozinha o risco de doença. Reserve um momento para agradecimentos e identificação dos estudantes.",
  ];

  const slides = [...document.querySelectorAll(".slide[data-slide]")];
  const stage = document.getElementById("stage");
  const progressValue = document.getElementById("progressValue");
  const slideCurrent = document.getElementById("slideCurrent");
  const progressLabel = document.getElementById("progressLabel");
  const welcome = document.getElementById("welcome");
  const menu = document.getElementById("slideMenu");
  const refs = document.getElementById("references");
  const notesPanel = document.getElementById("presenterNotes");
  const noteTitle = document.getElementById("noteTitle");
  const noteBody = document.getElementById("noteBody");
  const menuList = document.getElementById("slideMenuList");
  const checkboxes = [...document.querySelectorAll(".check-row input[type=checkbox]")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentIndex = 0;
  let started = false;

  const fragmentItems = (slide) => [...slide.querySelectorAll(".fragment")];

  function resetFragments(slide) {
    fragmentItems(slide).forEach((item) => item.classList.remove("revealed"));
    slide.querySelectorAll(".cycle-stage:first-child").forEach((item) => item.classList.add("revealed"));
  }

  function updatePresenterNotes() {
    noteTitle.textContent = `Slide ${String(currentIndex + 1).padStart(2, "0")} · ${slideTitles[currentIndex]}`;
    noteBody.innerHTML = `<p>${speakerNotes[currentIndex]}</p><p><strong>Fontes:</strong> Ministério da Saúde, páginas oficiais de Aedes aegypti, dengue e chikungunya. Para abrir os links, use o botão Fontes.</p>`;
  }

  function updateProgress() {
    const percent = ((currentIndex + 1) / slides.length) * 100;
    progressValue.style.width = `${percent}%`;
    slideCurrent.textContent = String(currentIndex + 1).padStart(2, "0");
    progressLabel.textContent = currentIndex === 0 ? "CAPA" : currentIndex === 9 ? "CONCLUSÃO" : `CAPÍTULO ${String(currentIndex).padStart(2, "0")}`;
    document.getElementById("prevBtn").disabled = currentIndex === 0;
    document.getElementById("nextBtn").disabled = currentIndex === slides.length - 1;
    document.getElementById("prevBtn").setAttribute("aria-disabled", String(currentIndex === 0));
    document.getElementById("nextBtn").setAttribute("aria-disabled", String(currentIndex === slides.length - 1));
    updatePresenterNotes();
    [...menuList.children].forEach((button, i) => {
      button.classList.toggle("current", i === currentIndex);
      button.setAttribute("aria-current", i === currentIndex ? "page" : "false");
    });
  }

  function goToSlide(index, { reset = true } = {}) {
    const nextIndex = Math.max(0, Math.min(slides.length - 1, index));
    slides[currentIndex]?.classList.remove("active");
    if (slides[currentIndex]) slides[currentIndex].setAttribute("aria-hidden", "true");
    currentIndex = nextIndex;
    const slide = slides[currentIndex];
    if (reset) resetFragments(slide);
    // Re-trigger the CSS entrance after changing the active slide.
    slide.classList.remove("active");
    void slide.offsetWidth;
    slide.classList.add("active");
    slide.setAttribute("aria-hidden", "false");
    updateProgress();
  }

  function revealNext() {
    const slide = slides[currentIndex];
    const next = fragmentItems(slide).find((item) => !item.classList.contains("revealed"));
    if (next) {
      next.classList.add("revealed");
      return true;
    }
    return false;
  }

  function hideLastReveal() {
    const slide = slides[currentIndex];
    const shown = fragmentItems(slide).filter((item) => item.classList.contains("revealed"));
    const firstStage = slide.querySelector(".cycle-stage:first-child");
    const removable = shown.reverse().find((item) => item !== firstStage);
    if (removable) {
      removable.classList.remove("revealed");
      return true;
    }
    return false;
  }

  function next() {
    if (!started) return startPresentation();
    if (menu.classList.contains("open") || refs.classList.contains("open")) return;
    if (!revealNext() && currentIndex < slides.length - 1) goToSlide(currentIndex + 1);
  }

  function previous() {
    if (!started) return;
    if (menu.classList.contains("open") || refs.classList.contains("open")) return;
    if (!hideLastReveal() && currentIndex > 0) goToSlide(currentIndex - 1, { reset: false });
  }

  function startPresentation() {
    if (started) return;
    started = true;
    welcome.classList.add("dismissed");
    document.getElementById("startBtn").classList.remove("visible");
    stage.focus({ preventScroll: true });
  }

  function resetPresentation() {
    started = false;
    goToSlide(0);
    welcome.classList.remove("dismissed");
    document.getElementById("startBtn").classList.remove("visible");
    closePanels();
  }

  function openPanel(panel) {
    closePanels(panel);
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    if (panel === menu) document.getElementById("menuBtn").setAttribute("aria-pressed", "true");
    if (panel === refs) document.getElementById("refsBtn").setAttribute("aria-pressed", "true");
    if (panel === notesPanel) document.getElementById("notesBtn").setAttribute("aria-pressed", "true");
  }

  function closePanels(except = null) {
    [menu, refs, notesPanel].forEach((panel) => {
      if (panel === except) return;
      panel.classList.remove("open");
      panel.setAttribute("aria-hidden", "true");
    });
    document.getElementById("menuBtn").setAttribute("aria-pressed", "false");
    document.getElementById("refsBtn").setAttribute("aria-pressed", "false");
    document.getElementById("notesBtn").setAttribute("aria-pressed", "false");
  }

  function togglePanel(panel) {
    if (panel.classList.contains("open")) closePanels();
    else openPanel(panel);
  }

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        document.body.classList.add("full-screen");
      } else {
        await document.exitFullscreen();
        document.body.classList.remove("full-screen");
      }
    } catch (error) {
      console.info("Tela cheia não está disponível neste navegador.", error);
    }
  }

  // Build the menu from the ten main slides, so it stays in sync with the deck.
  slideTitles.forEach((title, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "menu-item";
    button.innerHTML = `<span class="menu-index">${String(index + 1).padStart(2, "0")}</span><span>${title}</span>`;
    button.addEventListener("click", () => {
      startPresentation();
      goToSlide(index);
      closePanels();
    });
    menuList.appendChild(button);
  });

  document.getElementById("welcomeStart").addEventListener("click", async () => {
    startPresentation();
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      try {
        await document.documentElement.requestFullscreen();
      } catch (error) {
        // The browser can deny fullscreen; the F shortcut and toolbar button remain available.
        console.info("O navegador não permitiu abrir em tela cheia.", error);
      }
    }
  });
  document.getElementById("startBtn").addEventListener("click", startPresentation);
  document.getElementById("nextBtn").addEventListener("click", next);
  document.getElementById("prevBtn").addEventListener("click", previous);
  document.getElementById("restartBtn").addEventListener("click", resetPresentation);
  document.getElementById("brandHome").addEventListener("click", (event) => { event.preventDefault(); resetPresentation(); });
  document.getElementById("menuBtn").addEventListener("click", () => togglePanel(menu));
  document.getElementById("refsBtn").addEventListener("click", () => togglePanel(refs));
  document.getElementById("notesBtn").addEventListener("click", () => togglePanel(notesPanel));
  document.getElementById("fullscreenBtn").addEventListener("click", toggleFullscreen);

  document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => closePanels());
  });
  [menu, refs].forEach((panel) => panel.addEventListener("click", (event) => {
    if (event.target === panel) closePanels();
  }));

  // Arrow keys reveal one item at a time before moving between slides.
  window.addEventListener("keydown", (event) => {
    const target = event.target;
    const editing = target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
    if (editing && !["Escape", "F11"].includes(event.key)) return;
    if (event.key === "Escape") { closePanels(); return; }
    if (event.key.toLowerCase() === "f") { event.preventDefault(); toggleFullscreen(); return; }
    if (!started && ["Enter", " ", "ArrowRight", "PageDown"].includes(event.key)) { event.preventDefault(); startPresentation(); return; }
    if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") { event.preventDefault(); next(); }
    else if (event.key === "ArrowLeft" || event.key === "PageUp") { event.preventDefault(); previous(); }
    else if (event.key === "Home") { event.preventDefault(); resetPresentation(); }
    else if (event.key.toLowerCase() === "m") togglePanel(menu);
    else if (event.key.toLowerCase() === "r") togglePanel(refs);
    else if (event.key.toLowerCase() === "p") togglePanel(notesPanel);
  });

  checkboxes.forEach((checkbox) => checkbox.addEventListener("change", () => {
    const count = checkboxes.filter((item) => item.checked).length;
    document.getElementById("checkedCount").textContent = String(count);
    document.getElementById("checkProgress").style.width = `${(count / checkboxes.length) * 100}%`;
    document.getElementById("checkProgress").setAttribute("aria-valuenow", String(count));
  }));

  // Keep the editable cover/closing fields aligned and retain values on this device.
  const editable = [...document.querySelectorAll(".editable")];
  const editKeys = ["school", "students", "municipality", "students", "schoolCity"];
  const savedValues = {};
  try { Object.assign(savedValues, JSON.parse(localStorage.getItem("comunidade-sem-mosquito") || "{}")); } catch { /* private browsing can disable local storage */ }
  const keysByField = new Map(editable.map((element, index) => [element, editKeys[index] || `field-${index}`]));
  editable.forEach((element) => {
    const key = keysByField.get(element);
    const value = savedValues[key];
    if (value) element.textContent = value;
    element.addEventListener("input", () => {
      const group = [...keysByField.entries()].filter(([, fieldKey]) => fieldKey === key).map(([field]) => field);
      group.forEach((field) => { if (field !== element) field.textContent = element.textContent; });
      try {
        const nextValues = {};
        keysByField.forEach((fieldKey, field) => { nextValues[fieldKey] = field.textContent; });
        localStorage.setItem("comunidade-sem-mosquito", JSON.stringify(nextValues));
      } catch { /* keep the editable field usable without storage */ }
    });
  });

  document.addEventListener("fullscreenchange", () => {
    document.body.classList.toggle("full-screen", Boolean(document.fullscreenElement));
  });
  if (reducedMotion.matches) document.documentElement.classList.add("reduce-motion");
  reducedMotion.addEventListener?.("change", (event) => document.documentElement.classList.toggle("reduce-motion", event.matches));
  updateProgress();
})();
