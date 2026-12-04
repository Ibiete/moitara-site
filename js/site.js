(() => {
  const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Topo com borda ao rolar
  const topo = document.querySelector("[data-topo]");
  const onScroll = () => topo && topo.classList.toggle("is-rolado", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Menu móvel
  const btn = document.querySelector("[data-menu-btn]");
  const menu = document.querySelector("[data-menu]");
  if (btn && menu) {
    const fechar = () => { btn.setAttribute("aria-expanded", "false"); menu.classList.remove("is-aberto"); };
    btn.addEventListener("click", () => {
      const aberto = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!aberto));
      menu.classList.toggle("is-aberto", !aberto);
    });
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) fechar(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });
  }

  // Ano no rodapé
  document.querySelectorAll("[data-ano]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Revelar ao rolar
  const revelar = document.querySelectorAll(".revela");
  if ("IntersectionObserver" in window && !reduz) {
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visivel"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    revelar.forEach((el) => io.observe(el));
  } else revelar.forEach((el) => el.classList.add("is-visivel"));

  // Contadores
  const fmt = new Intl.NumberFormat("pt-BR");
  const contadores = document.querySelectorAll("[data-conta]");
  const anima = (el) => {
    const alvo = Number(el.dataset.conta);
    if (reduz) { el.textContent = fmt.format(alvo); return; }
    const t0 = performance.now(), dur = 1600;
    const passo = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt.format(Math.round(alvo * e));
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  if ("IntersectionObserver" in window) {
    const io2 = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) { anima(en.target); io2.unobserve(en.target); } });
    }, { threshold: 0.4 });
    contadores.forEach((el) => io2.observe(el));
  } else contadores.forEach(anima);

  // Palavra que gira na pergunta de acolhimento
  document.querySelectorAll("[data-giro]").forEach((el) => {
    const palavras = el.dataset.giro.split("|");
    let i = 0;
    const span = el.querySelector("span");
    if (reduz || !span) return;
    setInterval(() => {
      i = (i + 1) % palavras.length;
      const novo = document.createElement("span");
      novo.textContent = palavras[i];
      el.replaceChildren(novo);
    }, 2200);
  });

  // Formulário de contato -> NAIIAN ONE (tenant moitara)
  const form = document.querySelector("[data-form-contato]");
  if (form) {
    const status = form.querySelector(".form__status");
    const botao = form.querySelector("button[type=submit]");
    const setStatus = (msg, tipo) => { status.textContent = msg; status.className = `form__status cheio ${tipo || ""}`; };
    const params = new URLSearchParams(location.search);
    if (params.get("assunto")) {
      const sel = form.querySelector(`[name=frentes][value="${params.get("assunto")}"]`);
      if (sel) sel.checked = true;
    }
    form.addEventListener("input", (e) => e.target.closest(".is-invalido")?.classList.remove("is-invalido"));
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let primeiro = null;
      form.querySelectorAll("[required]").forEach((c) => {
        const ok = c.type === "checkbox" ? c.checked : c.value.trim() !== "" && c.checkValidity();
        if (!ok) { c.closest(".campo, .consentimento")?.classList.add("is-invalido"); primeiro ||= c; }
      });
      if (primeiro) { setStatus("Preencha os campos obrigatórios marcados com *.", "erro"); primeiro.focus(); return; }
      if (form.website.value) { form.reset(); setStatus(status.dataset.ok, "ok"); return; }
      const d = new FormData(form);
      const payload = {
        name: d.get("name").trim(),
        email: d.get("email").trim(),
        phone: d.get("phone").trim(),
        "Quem está escrevendo": d.get("perfil"),
        "Organização": d.get("organization").trim(),
        "Frentes de interesse": d.getAll("frentes"),
        message: d.get("message").trim(),
        "Consentimento LGPD": true,
        "Página": location.href,
      };
      botao.disabled = true;
      const rot = botao.textContent;
      botao.textContent = "Enviando…";
      setStatus("", "");
      try {
        const r = await fetch(form.dataset.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        form.reset();
        setStatus(status.dataset.ok, "ok");
      } catch (err) {
        console.error("Falha no envio:", err);
        setStatus(status.dataset.erro, "erro");
      } finally {
        botao.disabled = false;
        botao.textContent = rot;
      }
    });
  }
})();
