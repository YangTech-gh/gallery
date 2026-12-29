/**
 * Oral Harmony — conceito Yang Tech (proposta, ainda não é o site oficial).
 * Editorial premium claro: creme mineral, ameixa profunda, rosa pétala, dourado.
 * Interativo: hero em camadas (parallax de ponteiro + scroll), seletor das
 * áreas das irmãs, explorador de tratamentos, seletor de sorriso (quiz honesto,
 * sem diagnóstico), galeria com lightbox, linha do tempo do processo, FAQ com
 * busca. Sem depoimentos, estatísticas ou credenciais inventadas.
 * Contatos da clínica a confirmar; venda do conceito: Yang Tech.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Gem,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  RotateCcw,
  ScanFace,
  Search,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";

const IMG = {
  hero: "./assets/irmas-hero.jpg",
  bw: "./assets/irmas-black&white-style.jpg",
  sorriso1: "./assets/sorriso-1.jpg",
  sorriso2: "./assets/sorriso-2.jpg",
  logo: "./assets/logo-greybackground.png",
  // Banco (Unsplash), identificadas como ilustrativas na interface — não são
  // pacientes, equipe nem o espaço real da clínica.
  stockSmile: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=82",
  stockClinic: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1024&q=78",
};
const stockSmileSrcSet =
  "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=480&q=70 480w, https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=75 800w, https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1000&q=80 1000w";
const stockClinicSrcSet =
  "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=640&q=70 640w, https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1024&q=78 1024w, https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1600&q=82 1600w";

const WA_YANG =
  "https://wa.me/5519999148596?text=Ol%C3%A1!%20Vi%20o%20conceito%20de%20site%20da%20Oral%20Harmony%20na%20galeria%20da%20Yang%20Tech%20e%20quero%20conversar%20sobre%20colocar%20no%20ar.";

const AREAS = [
  {
    id: "endo",
    who: "Bruna",
    area: "Endodontia",
    icon: ShieldCheck,
    title: "Preservar o dente natural",
    text: "O tratamento de canal feito com técnica e calma: aliviar a dor, tratar a causa e manter o seu dente — com cada etapa explicada antes de começar.",
    points: ["Canal e retratamento", "Alívio da dor com segurança", "Explicação em linguagem simples"],
    pos: "68% 18%",
  },
  {
    id: "implanto",
    who: "Isabela",
    area: "Implantodontia",
    icon: Gem,
    title: "Devolver função e confiança",
    text: "Implantes e próteses planejados para você voltar a mastigar, falar e sorrir sem pensar duas vezes — no seu ritmo, com plano claro desde a avaliação.",
    points: ["Implantes e próteses", "Planejamento restaurador", "Acompanhamento contínuo"],
    pos: "38% 30%",
  },
];

const SERVICES = [
  { n: "01", tag: "Prevenção", icon: Stethoscope, title: "Avaliação & limpeza", img: IMG.sorriso2, pos: "50% 30%", text: "Escuta, exame e profilaxia com conversa clara sobre cada achado — sem pressa, sem empurrar tratamento.", items: ["Avaliação completa", "Limpeza dental", "Odontopediatria"], first: "Começa com conversa e exame: você sai sabendo exatamente como está o seu sorriso." },
  { n: "02", tag: "Precisão", icon: ShieldCheck, title: "Endodontia", img: IMG.bw, pos: "50% 20%", text: "Tratamento de canal com técnica para preservar o dente natural e aliviar a dor com segurança.", items: ["Canal", "Retratamento", "Urgências"], first: "A avaliação localiza a causa da dor e define se o dente pode — e deve — ser preservado." },
  { n: "03", tag: "Estrutura", icon: Gem, title: "Implantes & próteses", img: IMG.sorriso1, pos: "50% 35%", text: "Planejamento restaurador para devolver função e confiança ao mastigar, falar e sorrir.", items: ["Implantodontia", "Próteses", "Reabilitação"], first: "Planejamento individual: opções, tempos e investimento apresentados antes da decisão." },
  { n: "04", tag: "Estética", icon: Sparkles, title: "Lentes & clareamento", img: IMG.stockSmile, srcSet: stockSmileSrcSet, pos: "50% 38%", stock: true, text: "Estética do sorriso com leveza e intenção — harmonia que continua sendo você.", items: ["Lentes", "Clareamento", "Restaurações estéticas"], first: "A avaliação entende o que você quer mudar — e o que faz sentido preservar." },
  { n: "05", tag: "Harmonização", icon: ScanFace, title: "Harmonização facial", img: IMG.hero, pos: "62% 16%", text: "Botox e preenchimento com olhar conservador: realçar, nunca transformar.", items: ["Botox", "Preenchimento", "Planejamento facial"], first: "Planejamento facial conservador, pensado para o seu rosto — não para um padrão." },
  { n: "06", tag: "Saúde", icon: Leaf, title: "Periodontia", img: IMG.sorriso2, pos: "50% 60%", text: "Cuidado com gengiva e suporte dos dentes, base de qualquer sorriso saudável.", items: ["Gengiva", "Manutenção", "Acompanhamento"], first: "Avaliação da gengiva e um plano de manutenção que cabe na sua rotina." },
];

const GOALS = [
  { id: "dor", icon: ShieldCheck, label: "Estou com dor ou sensibilidade", service: 1, why: "Dor pede diagnóstico primeiro: a endodontia trata a causa e busca preservar o seu dente natural." },
  { id: "estetica", icon: Sparkles, label: "Quero um sorriso mais bonito", service: 3, why: "Lentes e clareamento com leveza: estética que realça sem apagar quem você é." },
  { id: "repor", icon: Gem, label: "Perdi um dente / uso prótese", service: 2, why: "Implantes e próteses planejados para devolver função e confiança ao mastigar e sorrir." },
  { id: "rosto", icon: ScanFace, label: "Quero harmonizar o rosto", service: 4, why: "Botox e preenchimento com olhar conservador: realçar, nunca transformar." },
  { id: "prevencao", icon: Stethoscope, label: "Quero cuidar e prevenir", service: 0, why: "Avaliação e limpeza com conversa clara sobre cada achado — sem empurrar tratamento." },
  { id: "gengiva", icon: Leaf, label: "Minha gengiva sangra / preocupa", service: 5, why: "A periodontia cuida da gengiva e do suporte dos dentes, base de qualquer sorriso saudável." },
];

const PRIORITIES = [
  { id: "calma", label: "Calma, sem pressa", note: "Atendimento com hora marcada e tempo para conversar em cada etapa." },
  { id: "clareza", label: "Entender tudo antes", note: "Opções, tempos e investimento explicados antes de qualquer decisão." },
  { id: "natural", label: "Resultado natural", note: "Um cuidado que continua sendo você — sem exagero, sem padrão pronto." },
];

const STEPS = [
  { n: "01", title: "Conversa", text: "Você conta o que procura e o que incomoda. A gente escuta antes de propor.", detail: "Nenhuma proposta antes de entender o seu momento: o que incomoda, o que você espera e o que prefere evitar." },
  { n: "02", title: "Avaliação", text: "Exame e, quando necessário, imagens — tudo explicado em linguagem simples.", detail: "Cada achado é mostrado e traduzido: o que é urgente, o que pode esperar e o que é só acompanhar." },
  { n: "03", title: "Plano claro", text: "Opções, tempos e investimento apresentados antes de qualquer decisão.", detail: "Você compara caminhos com calma — inclusive o de não tratar agora — e decide sem pressão." },
  { n: "04", title: "Cuidado contínuo", text: "Tratamento no seu ritmo, com revisão e manutenção programadas.", detail: "Depois do tratamento, revisão e manutenção programadas para o resultado durar." },
];

const GALLERY = [
  { src: IMG.hero, alt: "Bruna e Isabela, fundadoras da Oral Harmony", cap: "Bruna e Isabela, as fundadoras" },
  { src: IMG.bw, alt: "Bruna e Isabela em retrato preto e branco", cap: "As fundadoras, em preto e branco" },
  { src: IMG.sorriso1, alt: "Sorriso em imagem institucional da Oral Harmony", cap: "Imagem institucional da clínica" },
  { src: IMG.sorriso2, alt: "Sorriso em imagem institucional da Oral Harmony", cap: "Imagem institucional da clínica" },
  { src: IMG.stockClinic, srcSet: stockClinicSrcSet, alt: "Consultório odontológico claro e organizado (imagem ilustrativa de banco)", cap: "Ambiente clínico — imagem ilustrativa de banco" },
];

const FAQ = [
  { q: "Como agendo minha avaliação?", a: "Neste conceito, o agendamento é demonstrativo. Na versão oficial, este botão abre o WhatsApp da clínica para encontrar um horário que funcione para você." },
  { q: "Quais são os horários de atendimento?", a: "Horários a confirmar com a clínica antes da publicação oficial. A proposta prevê atendimento com hora marcada, de segunda a sexta." },
  { q: "Onde fica a Oral Harmony?", a: "Endereço a confirmar com a clínica. A referência atual da proposta é o Jardim São Paulo, em Poços de Caldas — MG." },
  { q: "A primeira avaliação já define o tratamento?", a: "Ela define o caminho: diagnóstico, opções e plano. Nenhum tratamento começa sem você entender e aprovar cada etapa." },
  { q: "Vocês fazem harmonização facial?", a: "Sim — botox e preenchimento com olhar conservador fazem parte dos cuidados propostos, sempre após avaliação e planejamento facial." },
  { q: "Este é o site oficial da clínica?", a: "Ainda não. Esta é uma proposta navegável criada pela Yang Tech para a Oral Harmony avaliar. Fotos, horários e contatos serão confirmados com a clínica antes de ir ao ar." },
];

const ROTATOR = ["escuta", "precisão", "leveza", "naturalidade"];

function InstagramIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

function Wordmark() {
  return (
    <a className="brand" href="#inicio" aria-label="Oral Harmony, início">
      <img className="brand-mark" src={IMG.logo} alt="" aria-hidden="true" width="44" height="44" decoding="async" fetchPriority="low" />
      <span className="brand-type"><strong>ORAL</strong><em>HARMONY</em></span>
    </a>
  );
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const [word, setWord] = useState(0);
  const [area, setArea] = useState(0);
  const [service, setService] = useState(0);
  const [svcPaused, setSvcPaused] = useState(false);
  const [goal, setGoal] = useState<string | null>(null);
  const [priority, setPriority] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [faq, setFaq] = useState<number | null>(0);
  const [faqQuery, setFaqQuery] = useState("");
  const [sell, setSell] = useState(() => {
    try { return !sessionStorage.getItem("yt-oral-off"); } catch { return true; }
  });
  const [sellReady, setSellReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSellReady(true), 1600);
    return () => clearTimeout(t);
  }, []);

  const go = useCallback((id: string) => {
    setMenu(false);
    document.querySelector(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, []);

  /* GSAP: hero, reveals, parallax, marquee + header/progresso (reduced-motion respeitado) */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ctx: ReturnType<typeof gsap.context> | undefined;
    if (!reduced) {
      ctx = gsap.context(() => {
        gsap.from(".hero-line > span", { yPercent: 115, duration: 1.05, stagger: 0.13, ease: "power4.out", delay: 0.12 });
        gsap.from(".hero-fade", { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", delay: 0.5 });
        gsap.from(".hero-visual", { y: 70, autoAlpha: 0, duration: 1.1, ease: "power3.out", delay: 0.3 });
        gsap.to(".hero-img img", {
          yPercent: -8, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((node) => {
          gsap.from(node, {
            y: 44, autoAlpha: 0, duration: 0.95, ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 88%" },
          });
        });
        gsap.utils.toArray<HTMLElement>(".parallax img").forEach((img) => {
          if (img.closest(".hero")) return;
          gsap.fromTo(img, { yPercent: -6 }, {
            yPercent: 6, ease: "none",
            scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
        const track = el.querySelector(".marquee-track");
        if (track) gsap.to(track, { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
      }, el);
    }
    let raf = 0;
    let wasScrolled = false;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const isScrolled = y > 24;
        if (isScrolled !== wasScrolled) { wasScrolled = isScrolled; setScrolled(isScrolled); }
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { ctx?.revert(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  /* Rotator de palavra do hero */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => { if (!document.hidden) setWord((w) => (w + 1) % ROTATOR.length); }, 2600);
    return () => clearInterval(t);
  }, []);

  /* Explorador: avanço automático pausável */
  useEffect(() => {
    if (svcPaused || window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 760px), (pointer: coarse)").matches) return;
    const t = setInterval(() => { if (!document.hidden) setService((s) => (s + 1) % SERVICES.length); }, 6500);
    return () => clearInterval(t);
  }, [svcPaused, service]);

  /* Lightbox: teclado + trava de scroll */
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((v) => (v === null ? v : (v + 1) % GALLERY.length));
      if (e.key === "ArrowLeft") setLightbox((v) => (v === null ? v : (v - 1 + GALLERY.length) % GALLERY.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [lightbox]);

  const onHeroPointer = (e: React.PointerEvent) => {
    const hero = heroRef.current;
    if (!hero || e.pointerType !== "mouse") return;
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    hero.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };

  const svc = SERVICES[service];
  const chosenGoal = GOALS.find((g) => g.id === goal);
  const chosenPriority = PRIORITIES.find((p) => p.id === priority);
  const faqVisible = FAQ.map((f, i) => ({ ...f, i })).filter(
    (f) => (f.q + f.a).toLowerCase().includes(faqQuery.trim().toLowerCase()),
  );

  return (
    <div ref={root} className="oral" id="inicio">
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <div className="concept-bar" role="note">
        <span>Conceito Yang Tech</span> Proposta navegável — ainda não é o site oficial da Oral Harmony.
        <a href="../index.html">Ver galeria</a>
      </div>

      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <Wordmark />
        <nav className="nav" aria-label="Navegação principal">
          <button onClick={() => go("#clinica")}>A clínica</button>
          <button onClick={() => go("#cuidados")}>Cuidados</button>
          <button onClick={() => go("#seu-sorriso")}>Seu sorriso</button>
          <button onClick={() => go("#processo")}>Como funciona</button>
          <button onClick={() => go("#duvidas")}>Dúvidas</button>
        </nav>
        <div className="header-cta">
          <a className="icon-link" href="https://www.instagram.com/oral.harmony/" target="_blank" rel="noreferrer" aria-label="Instagram @oral.harmony"><InstagramIcon /></a>
          <button className="btn btn-dark btn-sm" onClick={() => go("#contato")}>Agendar avaliação <ArrowUpRight size={15} /></button>
          <button className="menu-btn" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={menu ? "Fechar menu" : "Abrir menu"}>{menu ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Menu">
            <button onClick={() => go("#clinica")}>A clínica</button>
            <button onClick={() => go("#cuidados")}>Cuidados</button>
            <button onClick={() => go("#seu-sorriso")}>Seu sorriso</button>
            <button onClick={() => go("#processo")}>Como funciona</button>
            <button onClick={() => go("#contato")}>Agendar avaliação</button>
          </nav>
        )}
      </header>

      <main>
        {/* HERO — camadas com parallax de ponteiro e scroll */}
        <section className="hero" ref={heroRef} onPointerMove={onHeroPointer}>
          <span className="hero-orb orb-a" aria-hidden="true" />
          <span className="hero-orb orb-b" aria-hidden="true" />
          <div className="hero-copy">
            <p className="kicker hero-fade"><i /> Odontologia & harmonização · Poços de Caldas</p>
            <h1>
              <span className="hero-line"><span>Seu sorriso,</span></span>
              <span className="hero-line"><span><em>escutado</em> antes</span></span>
              <span className="hero-line"><span>de ser tratado.</span></span>
            </h1>
            <p className="lead hero-fade">Bruna e Isabela, duas irmãs dentistas, criaram um espaço de técnica e acolhimento — onde cada decisão é explicada com calma, no seu ritmo.</p>
            <p className="rotator hero-fade" aria-live="off">
              Um cuidado guiado por <em key={word}>{ROTATOR[word]}</em>.
            </p>
            <div className="hero-actions hero-fade">
              <button className="btn btn-primary" onClick={() => go("#contato")}>Agendar avaliação <ArrowUpRight size={18} /></button>
              <button className="btn btn-ghost" onClick={() => go("#seu-sorriso")}><Smile size={17} /> O que você procura?</button>
            </div>
            <p className="hero-meta hero-fade"><Clock3 size={14} /> Atendimento com hora marcada <span aria-hidden="true">·</span> <InstagramIcon size={14} /> @oral.harmony</p>
          </div>
          <div className="hero-visual">
            <span className="hero-arch" aria-hidden="true" />
            <figure className="hero-img parallax">
              <img src={IMG.hero} alt="Bruna e Isabela, fundadoras da Oral Harmony" width="1198" height="2100" fetchPriority="high" decoding="async" />
              <figcaption>Bruna · Endodontia&ensp;—&ensp;Isabela · Implantodontia</figcaption>
            </figure>
            <span className="hero-chip chip-a"><ShieldCheck size={15} /> Endodontia</span>
            <span className="hero-chip chip-b"><Gem size={15} /> Implantes</span>
            <span className="hero-chip chip-c"><ScanFace size={15} /> Harmonização</span>
            <span className="hero-badge" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <defs><path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <text><textPath href="#badge-circle">ORAL HARMONY · POÇOS DE CALDAS · </textPath></text>
              </svg>
              <HeartHandshake size={22} />
            </span>
          </div>
          <span className="hero-ghost" aria-hidden="true">Harmony</span>
          <button className="scroll-cue" onClick={() => go("#clinica")} aria-label="Rolar para conhecer a clínica">
            <span /> Conheça
          </button>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((k) => <span key={k}>Escuta · Precisão · Leveza · Estética natural · Cuidado contínuo ·&ensp;</span>)}
          </div>
        </div>

        {/* ABOUT + seletor de áreas */}
        <section className="section" id="clinica">
          <div className="meta" data-reveal><span>01 / A clínica</span><span>Bruna + Isabela</span></div>
          <div className="about-grid">
            <h2 data-reveal>Um sonho de duas irmãs. <em>Uma experiência feita para você.</em></h2>
            <div className="about-copy" data-reveal>
              <p>Elas escolheram a mesma profissão e transformaram o desejo de ter uma clínica própria em um lugar com presença, técnica e leveza.</p>
              <p>Na Oral Harmony, cada pessoa é recebida com tempo para conversar, entender possibilidades e cuidar de si com confiança — sem pressa e sem linguagem complicada.</p>
              <ul className="checks">
                <li><Check size={16} /> Conversa clara em cada etapa</li>
                <li><Check size={16} /> Plano de cuidado individual</li>
                <li><Check size={16} /> Ambiente sereno e seguro</li>
              </ul>
            </div>
          </div>

          <div className="areas" data-reveal>
            <div className="areas-tabs" role="tablist" aria-label="Áreas das fundadoras">
              {AREAS.map((a, i) => (
                <button key={a.id} role="tab" aria-selected={area === i} className={area === i ? "active" : ""} onClick={() => setArea(i)}>
                  <a.icon size={18} />
                  <span><b>{a.who}</b><small>{a.area}</small></span>
                </button>
              ))}
            </div>
            <div className="areas-panel" key={AREAS[area].id}>
              <figure className="areas-img">
                <img src={IMG.hero} alt="Bruna e Isabela, fundadoras da Oral Harmony" style={{ objectPosition: AREAS[area].pos }} loading="lazy" decoding="async" />
              </figure>
              <div className="areas-copy">
                <p className="kicker"><i /> {AREAS[area].who} · {AREAS[area].area}</p>
                <h3>{AREAS[area].title}</h3>
                <p>{AREAS[area].text}</p>
                <ul className="checks">
                  {AREAS[area].points.map((p) => <li key={p}><Check size={16} /> {p}</li>)}
                </ul>
              </div>
            </div>
          </div>

          <div className="about-photos">
            <figure className="parallax tall" data-reveal><img src={IMG.bw} alt="Bruna e Isabela em retrato preto e branco" loading="lazy" decoding="async" /><figcaption>As fundadoras</figcaption></figure>
            <figure className="parallax wide" data-reveal><img src={IMG.sorriso1} alt="Sorriso em imagem institucional da Oral Harmony" loading="lazy" decoding="async" /><figcaption>Estética com naturalidade</figcaption></figure>
            <blockquote data-reveal>“Cuidado tranquilo. Técnica segura. Resultados que continuam sendo você.”<cite>— Oral Harmony</cite></blockquote>
          </div>
        </section>

        {/* EXPLORADOR DE TRATAMENTOS */}
        <section className="section services" id="cuidados">
          <div className="meta" data-reveal><span>02 / Cuidados</span><span>Explore os tratamentos</span></div>
          <div className="services-head">
            <h2 data-reveal>O que faz sentido <em>para o seu momento?</em></h2>
            <p data-reveal>Todo cuidado começa em uma avaliação individual. Toque em um cuidado para explorar — do preventivo ao estético:</p>
          </div>
          <div
            className="explorer"
            data-reveal
            onMouseEnter={() => setSvcPaused(true)}
            onMouseLeave={() => setSvcPaused(false)}
            onFocus={() => setSvcPaused(true)}
            onBlur={() => setSvcPaused(false)}
          >
            <div className="explorer-list" role="tablist" aria-label="Tratamentos">
              {SERVICES.map((s, i) => (
                <button
                  key={s.n}
                  role="tab"
                  aria-selected={service === i}
                  className={`explorer-item ${service === i ? "active" : ""}`}
                  onClick={() => setService(i)}
                >
                  <span className="explorer-n">{s.n}</span>
                  <span className="explorer-label"><b>{s.title}</b><small>{s.tag}</small></span>
                  <s.icon size={19} />
                  {service === i && !svcPaused && <span className="explorer-progress" key={`p-${service}`} aria-hidden="true" />}
                </button>
              ))}
            </div>
            <article className="explorer-panel" key={svc.n}>
              <figure className="explorer-img">
                <img src={svc.img} srcSet={"srcSet" in svc ? svc.srcSet : undefined} sizes="(max-width:760px) calc(100vw - 40px), 560px" alt="" aria-hidden="true" style={{ objectPosition: svc.pos }} loading="lazy" decoding="async" fetchPriority="low" />
                <span className="explorer-ghost" aria-hidden="true">{svc.n}</span>
                {"stock" in svc && svc.stock && <span className="explorer-stock">Imagem ilustrativa de banco</span>}
              </figure>
              <div className="explorer-copy">
                <span className="service-tag">{svc.tag}</span>
                <h3>{svc.title}</h3>
                <p>{svc.text}</p>
                <ul className="explorer-items">{svc.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <p className="explorer-first"><b>Primeiro passo:</b> {svc.first}</p>
                <div className="explorer-nav">
                  <button className="btn btn-ghost btn-sm" onClick={() => setService((service - 1 + SERVICES.length) % SERVICES.length)} aria-label="Tratamento anterior"><ArrowLeft size={16} /></button>
                  <span aria-live="polite">{service + 1} de {SERVICES.length}</span>
                  <button className="btn btn-ghost btn-sm" onClick={() => setService((service + 1) % SERVICES.length)} aria-label="Próximo tratamento"><ArrowRight size={16} /></button>
                  <button className="btn btn-primary btn-sm explorer-cta" onClick={() => go("#contato")}>Agendar avaliação <ArrowUpRight size={15} /></button>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* SELETOR DE SORRISO */}
        <section className="section selector" id="seu-sorriso">
          <div className="meta" data-reveal><span>03 / Seu sorriso</span><span>Orientação inicial</span></div>
          <div className="selector-head">
            <h2 data-reveal>O que você <em>procura hoje?</em></h2>
            <p data-reveal>Responda em dois toques e veja por onde a conversa pode começar. É uma orientação inicial — não substitui a avaliação na clínica.</p>
          </div>
          <div className="selector-grid">
            <div className="selector-steps" data-reveal>
              <p className="selector-step-label"><span>1</span> Seu objetivo</p>
              <div className="goal-grid">
                {GOALS.map((g) => (
                  <button key={g.id} className={`goal ${goal === g.id ? "active" : ""}`} aria-pressed={goal === g.id} onClick={() => setGoal(g.id)}>
                    <g.icon size={20} /> {g.label}
                  </button>
                ))}
              </div>
              <p className="selector-step-label"><span>2</span> O que mais importa para você</p>
              <div className="priority-row">
                {PRIORITIES.map((p) => (
                  <button key={p.id} className={`priority ${priority === p.id ? "active" : ""}`} aria-pressed={priority === p.id} onClick={() => setPriority(p.id)}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <aside className="selector-result" data-reveal aria-live="polite">
              {chosenGoal ? (
                <div key={chosenGoal.id + (priority ?? "")} className="result-in">
                  <p className="kicker"><i /> Por onde começar</p>
                  <h3>{SERVICES[chosenGoal.service].title}</h3>
                  <p>{chosenGoal.why}</p>
                  {chosenPriority && <p className="result-note"><HeartHandshake size={16} /> {chosenPriority.note}</p>}
                  <div className="result-actions">
                    <button className="btn btn-primary btn-sm" onClick={() => { setService(chosenGoal.service); go("#cuidados"); }}>
                      Ver este cuidado <ArrowDownRight size={15} />
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => go("#contato")}>Agendar avaliação</button>
                    <button className="result-reset" onClick={() => { setGoal(null); setPriority(null); }}>
                      <RotateCcw size={14} /> Recomeçar
                    </button>
                  </div>
                </div>
              ) : (
                <div className="result-empty">
                  <Smile size={34} />
                  <h3>Seu caminho aparece aqui</h3>
                  <p>Escolha um objetivo ao lado — a gente mostra o cuidado que faz sentido e o primeiro passo, sem compromisso.</p>
                </div>
              )}
            </aside>
          </div>
        </section>

        {/* GALERIA + LIGHTBOX */}
        <section className="section gallery">
          <div className="meta" data-reveal><span>04 / Olhar</span><span>Clínica + ilustrativas identificadas · toque para ampliar</span></div>
          <h2 data-reveal>Beleza sem exagero, <em>detalhe sem pressa.</em></h2>
          <div className="gallery-grid">
            {GALLERY.map((g, i) => (
              <button key={g.src + i} className={`gallery-item gi-${i}`} data-reveal onClick={() => setLightbox(i)} aria-label={`Ampliar: ${g.cap}`}>
                <img src={g.src} srcSet={"srcSet" in g ? g.srcSet : undefined} sizes="(max-width:760px) 50vw, 420px" alt={g.alt} loading="lazy" decoding="async" fetchPriority="low" />
                <span className="gallery-cap">{g.cap} <ArrowUpRight size={14} /></span>
              </button>
            ))}
            <div className="gallery-note" data-reveal>
              <p>Sem antes-e-depois inventado: imagens da clínica e, quando forem de banco, identificadas como ilustrativas — nunca como pacientes ou equipe.</p>
              <a href="https://www.instagram.com/oral.harmony/" target="_blank" rel="noreferrer">Ver no Instagram <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        {/* LINHA DO TEMPO DO PROCESSO */}
        <section className="section process" id="processo">
          <div className="meta" data-reveal><span>05 / Como funciona</span><span>Quatro passos · toque para explorar</span></div>
          <h2 data-reveal>Do diálogo <em>ao cuidado.</em></h2>
          <div className="timeline" data-reveal>
            <div className="timeline-track" aria-hidden="true">
              <span className="timeline-fill" style={{ transform: `scaleX(${step / (STEPS.length - 1)})` }} />
            </div>
            <ol className="timeline-steps">
              {STEPS.map((s, i) => (
                <li key={s.n}>
                  <button
                    className={`timeline-step ${step === i ? "active" : ""} ${i < step ? "done" : ""}`}
                    aria-pressed={step === i}
                    onClick={() => setStep(i)}
                  >
                    <span className="timeline-dot">{i < step ? <Check size={15} /> : s.n}</span>
                    <b>{s.title}</b>
                  </button>
                </li>
              ))}
            </ol>
            <article className="timeline-panel" key={STEPS[step].n} aria-live="polite">
              <span className="step-n" aria-hidden="true">{STEPS[step].n}</span>
              <div>
                <h3>{STEPS[step].title}</h3>
                <p className="timeline-lead">{STEPS[step].text}</p>
                <p>{STEPS[step].detail}</p>
              </div>
              <div className="timeline-nav">
                <button className="btn btn-ghost btn-sm" disabled={step === 0} onClick={() => setStep(step - 1)} aria-label="Passo anterior"><ArrowLeft size={16} /></button>
                <button className="btn btn-ghost btn-sm" disabled={step === STEPS.length - 1} onClick={() => setStep(step + 1)} aria-label="Próximo passo"><ArrowRight size={16} /></button>
              </div>
            </article>
          </div>
        </section>

        {/* FAQ com busca */}
        <section className="section faq" id="duvidas">
          <div className="faq-grid">
            <div data-reveal>
              <p className="kicker"><i /> Antes de vir</p>
              <h2>Alguma dúvida <em>antes da avaliação?</em></h2>
              <label className="faq-search">
                <Search size={17} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Buscar nas dúvidas…"
                  value={faqQuery}
                  onChange={(e) => setFaqQuery(e.target.value)}
                  aria-label="Buscar nas dúvidas frequentes"
                />
              </label>
            </div>
            <div className="faq-list" data-reveal>
              {faqVisible.length === 0 && <p className="faq-empty">Nada por aqui com esse termo — tente “horário”, “avaliação” ou “harmonização”.</p>}
              {faqVisible.map((f) => (
                <div className={`faq-item ${faq === f.i ? "open" : ""}`} key={f.q}>
                  <button onClick={() => setFaq(faq === f.i ? null : f.i)} aria-expanded={faq === f.i} aria-controls={`faq-${f.i}`}>
                    <span>{f.q}</span><ChevronDown size={20} />
                  </button>
                  <div className="faq-answer" id={`faq-${f.i}`} role="region"><p>{f.a}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT / BOOKING */}
        <section className="contact" id="contato">
          <figure className="contact-img parallax" aria-hidden="true"><img src={IMG.bw} alt="" loading="lazy" decoding="async" /></figure>
          <div className="contact-inner">
            <p className="kicker light" data-reveal><i /> Agendamento demonstrativo · conceito</p>
            <h2 data-reveal>Vamos desenhar um cuidado que <em>faça sentido para você.</em></h2>
            <p className="contact-lead" data-reveal>Na versão oficial, este botão abre o WhatsApp da clínica. Horários, endereço e número serão confirmados com a Oral Harmony antes da publicação.</p>
            <div className="contact-actions" data-reveal>
              <span className="btn btn-primary is-demo" aria-disabled="true"><CalendarDays size={18} /> Agendar pelo WhatsApp <small>em breve</small></span>
              <a className="btn btn-outline-light" href="https://www.instagram.com/oral.harmony/" target="_blank" rel="noreferrer"><InstagramIcon /> @oral.harmony</a>
            </div>
            <div className="contact-cards" data-reveal>
              <div><MapPin size={18} /><span><b>Jardim São Paulo · Poços de Caldas, MG</b><br />Endereço a confirmar com a clínica</span></div>
              <div><Clock3 size={18} /><span><b>Hora marcada</b><br />Horários a confirmar</span></div>
              <div><InstagramIcon size={18} /><span><b>@oral.harmony</b><br />Acompanhe o trabalho</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <Wordmark />
        <span>Conceito criado pela Yang Tech — proposta para a Oral Harmony, ainda não é o site oficial.</span>
        <a href="../index.html">Galeria Yang Tech <ArrowUpRight size={14} /></a>
      </footer>

      {/* LIGHTBOX */}
      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={GALLERY[lightbox].cap} onClick={() => setLightbox(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={GALLERY[lightbox].src} srcSet={"srcSet" in GALLERY[lightbox] ? GALLERY[lightbox].srcSet : undefined} sizes="94vw" alt={GALLERY[lightbox].alt} decoding="async" />
            <figcaption>{GALLERY[lightbox].cap} · {lightbox + 1} de {GALLERY.length}</figcaption>
          </figure>
          <button className="lightbox-x" aria-label="Fechar" onClick={() => setLightbox(null)}><X size={22} /></button>
          <button className="lightbox-prev" aria-label="Imagem anterior" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + GALLERY.length) % GALLERY.length); }}><ArrowLeft size={20} /></button>
          <button className="lightbox-next" aria-label="Próxima imagem" onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % GALLERY.length); }}><ArrowRight size={20} /></button>
          <div className="lightbox-thumbs" onClick={(e) => e.stopPropagation()}>
            {GALLERY.map((g, i) => (
              <button key={i} className={i === lightbox ? "active" : ""} onClick={() => setLightbox(i)} aria-label={`Ver imagem ${i + 1}: ${g.cap}`}>
                <img src={g.src} alt="" aria-hidden="true" loading="lazy" decoding="async" fetchPriority="low" />
              </button>
            ))}
          </div>
        </div>
      )}

      {sell && sellReady && (
        <aside className="sell-card" aria-label="Proposta Yang Tech">
          <button className="sell-x" aria-label="Fechar" onClick={() => { setSell(false); try { sessionStorage.setItem("yt-oral-off", "1"); } catch { /* ok */ } }}><X size={16} /></button>
          <strong>Conceito criado pela Yang Tech</strong>
          <p>Esta é uma proposta navegável — ainda não é o site oficial. Gostou? Ajustamos com suas fotos, horários e WhatsApp e publicamos.</p>
          <div className="sell-row">
            <a className="sell-main" target="_blank" rel="noreferrer" href={WA_YANG}><MessageCircle size={15} /> Quero este site</a>
            <a className="sell-alt" href="mailto:earth.tupa@gmail.com?subject=Conceito%20Oral%20Harmony%20%E2%80%94%20quero%20no%20ar"><Mail size={15} /> E-mail</a>
          </div>
          <p className="sell-contacts">
            <a href={WA_YANG} target="_blank" rel="noreferrer"><Phone size={13} /> WhatsApp +55 19 99914-8596</a>
            <a href="mailto:earth.tupa@gmail.com"><Mail size={13} /> earth.tupa@gmail.com</a>
          </p>
        </aside>
      )}
    </div>
  );
}
