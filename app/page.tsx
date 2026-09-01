"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

/* ── Ícone Material Symbols ─────────────────────────── */
function Icon({
  name,
  filled,
  className = "",
}: {
  name: string;
  filled?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={
        filled
          ? { fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }
          : undefined
      }
    >
      {name}
    </span>
  );
}

/* ── Logotipo em texto ──────────────────────────────── */
function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-bold tracking-tight text-on-surface select-none ${className}`}>
      Faz Minha <span className="text-primary-container">Música</span>
    </span>
  );
}

/* ── Equalizador de fundo (Hero) ─────────────────────
   Barras estáticas em posição, altura e delay — geradas
   uma única vez, sem Math.random em render (evita
   divergência entre SSR e client). ──────────────────── */
const EQ_HEIGHTS = [
  22, 38, 54, 30, 46, 62, 28, 50, 36, 58, 24, 44, 40, 60, 32, 48, 26, 56, 34,
  42, 20, 52, 38, 46, 30, 60, 24, 42, 54, 36, 48, 28, 58, 32, 44, 40, 50, 22,
  56, 34, 46, 26, 60, 38, 30, 52, 24, 44,
];
const EQ_DELAYS = EQ_HEIGHTS.map((_, i) => (i % 8) * 0.15);
const EQ_DURATIONS = EQ_HEIGHTS.map((_, i) => 1.6 + (i % 5) * 0.22);

function HeroEqualizer() {
  return (
    <div
      aria-hidden="true"
      className="hero-eq-wrap pointer-events-none absolute inset-x-0 bottom-0 h-[100px] sm:h-[130px] md:h-[180px] overflow-hidden"
      style={{
        maskImage: "linear-gradient(to top, black, transparent)",
        WebkitMaskImage: "linear-gradient(to top, black, transparent)",
      }}
    >
      <div className="flex items-end justify-center gap-[3px] md:gap-1 h-full w-full px-2">
        {EQ_HEIGHTS.map((h, i) => (
          <span
            key={i}
            className="eq-bar w-[3px] md:w-[4px] rounded-full bg-primary/15"
            style={
              {
                "--eq-h": `${h}%`,
                animationDelay: `${EQ_DELAYS[i]}s`,
                animationDuration: `${EQ_DURATIONS[i]}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <style jsx global>{`
        .eq-bar {
          height: var(--eq-h);
          transform-origin: bottom;
          animation-name: eqPulse;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        @keyframes eqPulse {
          0%,
          100% {
            transform: scaleY(0.55);
            opacity: 0.7;
          }
          50% {
            transform: scaleY(1);
            opacity: 1;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .eq-bar {
            animation: none;
            transform: scaleY(0.8);
          }
        }
      `}</style>
    </div>
  );
}

/* ── FAQ / Dúvidas Item — estilo editorial, sem card ── */
function DuvidaItem({
  question,
  answer,
  isFirst,
}: {
  question: string;
  answer: string;
  isFirst?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`${
        isFirst ? "border-t" : ""
      } border-b border-outline-variant/30`}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-start justify-between gap-6 py-6 text-left cursor-pointer group"
      >
        <span className="text-lg md:text-xl font-semibold text-on-surface group-hover:text-primary transition-colors">
          {question}
        </span>
        <span
          className={`shrink-0 mt-0.5 text-primary-container text-[24px] transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        >
          <Icon name="add" />
        </span>
      </button>
      <div className={`faq-answer ${open ? "open" : ""}`}>
        <div>
          <p className="text-base text-on-surface-variant pb-6 pr-8 md:pr-16 leading-relaxed">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════
   LANDING PAGE
   ════════════════════════════════════════════════════ */
export default function Home() {
  const [navbarVisible, setNavbarVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLElement>(null);

  // Lógica de scroll: some ao rolar para baixo, reaparece ao rolar para cima
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        setNavbarVisible(true);
        setLastScrollY(currentScrollY);
        return;
      }

      if (currentScrollY > lastScrollY + 8) {
        setNavbarVisible(false);
      } else if (currentScrollY < lastScrollY - 8) {
        setNavbarVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { href: "#como-funciona", label: "Como Funciona" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#seguranca", label: "Segurança" },
    { href: "#preco", label: "Preço" },
    { href: "#duvidas", label: "Dúvidas" },
  ];

  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!carouselRef.current) return;
    setIsMouseDown(true);
    setStartX(e.pageX - carouselRef.current.offsetLeft);
    setScrollLeftState(carouselRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsMouseDown(false);
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isMouseDown || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    carouselRef.current.scrollLeft = scrollLeftState - walk;
  };

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = direction === "left" ? -340 : 340;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const printsFotos = [
    { id: 1, imagem: "" },
    { id: 2, imagem: "" },
    { id: 3, imagem: "" },
    { id: 4, imagem: "" },
    { id: 5, imagem: "" },
    { id: 6, imagem: "" },
  ];

  const parceirosPagamento = ["Hotmart", "Stripe", "Cakto"];

  return (
    <>
      {/* ══════════════ NAVBAR FLUTUANTE — sempre com os links visíveis, sem hambúrguer ══════════════ */}
      <nav
        ref={navbarRef}
        className={`navbar-floating ${navbarVisible ? "is-visible" : "is-hidden"}`}
      >
        <div className="nav-inner flex items-center justify-between gap-3 sm:gap-6 px-3 py-3 sm:px-6 md:px-8 md:py-5">
          {/* Logo — escondida no mobile para dar espaço aos links e ao botão */}
          <a href="#" className="hidden sm:flex items-center shrink-0 select-none">
            <Wordmark className="text-xl md:text-2xl" />
          </a>

          {/* Links — no mobile ocupam o espaço livre com scroll horizontal;
              no desktop ficam centralizados entre a logo e o CTA */}
          <div
            className="flex items-center gap-4 sm:gap-6 md:gap-8 overflow-x-auto no-scrollbar min-w-0 flex-1 sm:flex-1 sm:justify-center"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link text-sm md:text-[15px] font-semibold tracking-wide text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA — compacto no mobile, com um pouco mais de respiro no desktop */}
          <a
            href="#preco"
            className="shrink-0 inline-flex items-center gap-1.5 bg-primary-container text-on-primary text-sm font-semibold tracking-wide px-3 py-2 sm:px-4 sm:py-2 md:px-5 md:py-2.5 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-200"
          >
            <Icon name="music_note" className="text-[16px]" />
            <span>Criar</span>
            <span className="hidden sm:inline"> Minha Música</span>
          </a>
        </div>
      </nav>

      <main className="pt-20 md:pt-24">
        {/* ══════════════ 1 · HERO ══════════════ */}
        <section className="relative bg-background overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-6 pt-14 pb-32 sm:pb-36 md:py-28 relative z-10">
            <div className="flex flex-col gap-5 sm:gap-6 max-w-2xl">
              <h1 className="font-display text-[30px] sm:text-[38px] md:text-[56px] font-bold leading-[1.15] sm:leading-[1.08] tracking-tight text-on-surface">
                Transforme sentimentos
                <br className="hidden md:block" /> em uma música{" "}
                <span className="text-primary-container">única.</span>
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant max-w-lg leading-relaxed">
                Presenteie quem você ama com uma canção feita sob medida —
                composta e produzida exclusivamente para contar a história de
                vocês.
              </p>
              <div className="pt-3 sm:pt-2">
                <a
                  href="#preco"
                  className="inline-flex items-center gap-2 bg-primary-container text-on-primary text-sm font-semibold tracking-wide px-8 py-4 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-200"
                >
                  <Icon name="music_note" className="text-[20px]" />
                  Criar Minha Música
                </a>
              </div>
            </div>
          </div>

          {/* Animação de fundo — equalizador sutil */}
          <HeroEqualizer />
        </section>

        {/* ══════════════ 2 · POR QUE UMA MÚSICA IMPORTA ══════════════ */}
        <section className="bg-surface-container py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl md:text-[32px] font-semibold text-on-surface">
                Por Que Uma Música Importa
              </h2>
              <p className="text-base text-on-surface-variant mt-3 leading-relaxed">
                Uma música feita à medida vai além de um presente — é um gesto que marca para sempre.
              </p>
            </div>

            <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-x-10 gap-y-10 max-w-5xl">
              <div className="flex flex-col gap-2 border-l-2 border-primary-container/50 pl-5">
                <h3 className="text-lg font-semibold text-on-surface">
                  Para Declarar
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Palavras que ficam no papel nem sempre chegam ao coração. Uma música traduz o que você sente em melodia, com a voz de quem ama mais.
                </p>
              </div>

              <div className="flex flex-col gap-2 border-l-2 border-primary-container/50 pl-5">
                <h3 className="text-lg font-semibold text-on-surface">
                  Para Homenagear
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Aniversários, formaturas, casamentos, nascimentos — cada data merece uma trilha sonora que conte a história de quem está sendo celebrado.
                </p>
              </div>

              <div className="flex flex-col gap-2 border-l-2 border-primary-container/50 pl-5">
                <h3 className="text-lg font-semibold text-on-surface">
                  Para Comemorar
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Marcações especiais, conquistas ou simplesmente um "obrigado" — uma música é o presente que dura muito mais que qualquer objeto.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════ 3 · COMO FUNCIONA ══════════════ */}
        <section id="como-funciona" className="bg-surface py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-2xl md:text-[32px] font-semibold text-on-surface">
                Como Funciona
              </h2>
              <p className="text-base text-on-surface-variant mt-3 max-w-xl mx-auto leading-relaxed">
                Em três passos simples, você encomenda uma música que ninguém
                mais no mundo tem.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="flex flex-col gap-4 bg-surface p-8 rounded-xl soft-shadow border border-white/80 hover:shadow-lg transition-shadow duration-300">
                <div className="w-14 h-14 rounded-lg bg-primary-container/15 flex items-center justify-center">
                  <Icon name="quiz" filled className="text-[32px] text-primary-container" />
                </div>
                <h3 className="text-xl font-semibold text-on-surface">
                  1. Responda o Quiz
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Você conta pra gente pra quem é a música, escolhe o estilo
                  (sertanejo, MPB, pop…), e compartilha memórias ou qualidades
                  da pessoa. Leva uns 5 minutos.
                </p>
              </div>

              <div className="flex flex-col gap-4 bg-surface p-8 rounded-xl soft-shadow border border-white/80 hover:shadow-lg transition-shadow duration-300">
                <div className="w-14 h-14 rounded-lg bg-primary-container/15 flex items-center justify-center">
                  <Icon name="music_note" filled className="text-[32px] text-primary-container" />
                </div>
                <h3 className="text-xl font-semibold text-on-surface">
                  2. A Música é Criada
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Com base no que você respondeu, a gente compõe a letra e
                  produz a melodia do zero. Nenhuma música sai igual à outra.
                </p>
              </div>

              <div className="flex flex-col gap-4 bg-surface p-8 rounded-xl soft-shadow border border-white/80 hover:shadow-lg transition-shadow duration-300">
                <div className="w-14 h-14 rounded-lg bg-primary-container/15 flex items-center justify-center">
                  <Icon name="mail" filled className="text-[32px] text-primary-container" />
                </div>
                <h3 className="text-xl font-semibold text-on-surface">
                  3. Receba por E-mail
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Você recebe o MP3 em alta qualidade direto no e-mail em até 6
                  horas, pronto pra ouvir, baixar e presentear. A partir da
                  entrega, a música é sua — para sempre.
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <a
                href="#preco"
                className="inline-flex items-center gap-2 bg-primary-container text-on-primary text-sm font-semibold tracking-wide px-8 py-4 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-200"
              >
                <Icon name="music_note" className="text-[20px]" />
                Criar Minha Música
              </a>
            </div>
          </div>
        </section>

        {/* ══════════════ 4 · PROVA SOCIAL (SCROLL DE FOTOS) ══════════════ */}
        <section id="depoimentos" className="bg-background py-16 md:py-24 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="mb-10 text-center md:text-left">
              <h2 className="text-2xl md:text-[32px] font-semibold text-on-surface leading-snug">
                Por que mais de 3.500 pessoas amam o Faz Minha Música
              </h2>
              <p className="text-base text-on-surface-variant mt-2 max-w-xl leading-relaxed">
                Arraste para o lado ou use o mouse para ver as mensagens e reações reais de quem recebeu a surpresa.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              <div className="bg-surface rounded-xl p-6 text-center soft-shadow border border-outline-variant/30">
                <p className="text-3xl md:text-4xl font-bold text-primary">4.9</p>
                <p className="text-sm text-on-surface-variant mt-1">Nota Média</p>
              </div>
              <div className="bg-surface rounded-xl p-6 text-center soft-shadow border border-outline-variant/30">
                <p className="text-3xl md:text-4xl font-bold text-primary">3.500+</p>
                <p className="text-sm text-on-surface-variant mt-1">Músicas Entregues</p>
              </div>
              <div className="bg-surface rounded-xl p-6 text-center soft-shadow border border-outline-variant/30">
                <p className="text-3xl md:text-4xl font-bold text-primary">6h</p>
                <p className="text-sm text-on-surface-variant mt-1">Tempo de Entrega</p>
              </div>
              <div className="bg-surface rounded-xl p-6 text-center soft-shadow border border-outline-variant/30">
                <p className="text-3xl md:text-4xl font-bold text-primary">98%</p>
                <p className="text-sm text-on-surface-variant mt-1">Satisfação</p>
              </div>
            </div>

            <div className="relative">
              <button
                onClick={() => scrollCarousel("left")}
                aria-label="Voltar depoimento"
                className="hidden md:flex absolute -left-7 lg:-left-10 top-1/2 -translate-y-1/2 z-20 text-on-surface-variant/80 hover:text-primary active:scale-90 hover:scale-110 transition-all cursor-pointer select-none p-1"
              >
                <Icon name="chevron_left" className="text-[46px] lg:text-[54px]" />
              </button>

              <button
                onClick={() => scrollCarousel("right")}
                aria-label="Avançar depoimento"
                className="hidden md:flex absolute -right-7 lg:-right-10 top-1/2 -translate-y-1/2 z-20 text-on-surface-variant/80 hover:text-primary active:scale-90 hover:scale-110 transition-all cursor-pointer select-none p-1"
              >
                <Icon name="chevron_right" className="text-[46px] lg:text-[54px]" />
              </button>

              <div
                ref={carouselRef}
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseLeave}
                onMouseUp={handleMouseUp}
                onMouseMove={handleMouseMove}
                className={`flex gap-6 overflow-x-auto pb-6 pt-2 select-none ${
                  isMouseDown
                    ? "cursor-grabbing scroll-auto"
                    : "cursor-grab scroll-smooth snap-x snap-mandatory"
                }`}
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {printsFotos.map((print) => (
                  <div
                    key={print.id}
                    className="snap-center shrink-0 w-[270px] sm:w-[290px] md:w-[310px] aspect-[9/16] bg-surface rounded-2xl border border-outline-variant/30 soft-shadow overflow-hidden relative group hover:shadow-xl hover:border-primary/40 transition-all duration-300 pointer-events-none sm:pointer-events-auto flex items-center justify-center"
                  >
                    {print.imagem ? (
                      <Image
                        src={print.imagem}
                        alt="Depoimento de cliente"
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-surface border border-outline-variant/20 rounded-2xl flex items-center justify-center" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-on-surface-variant md:hidden">
              <Icon name="swipe" className="text-[16px] text-primary" />
              <span>Deslize para ver mais fotos</span>
            </div>
          </div>
        </section>

        {/* ══════════════ QUEM ESTÁ POR TRÁS DAS COMPOSIÇÕES ══════════════ */}
        <section className="bg-surface py-10 md:py-14">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="max-w-2xl mx-auto text-center mb-8">
              <h2 className="text-xl md:text-2xl font-semibold text-on-surface">
                Quem Está Por Trás das Composições
              </h2>
              <p className="text-sm md:text-base text-on-surface-variant mt-2 leading-relaxed">
                Nossas músicas são compostas com apoio de inteligência artificial —
                mas cada etapa é conduzida por profissionais humanos, que orientam,
                revisam e ajustam o resultado para garantir que a música saia com
                sensibilidade e qualidade de verdade.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto">
              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon name="person" filled className="text-[20px] md:text-[22px] text-primary" />
                </div>
                <h3 className="text-xs md:text-sm font-semibold text-on-surface">
                  Compositor
                </h3>
                <p className="text-xs text-on-surface-variant leading-snug hidden md:block">
                  Guia a IA na letra e no estilo de cada história.
                </p>
              </div>

              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon name="graphic_eq" filled className="text-[20px] md:text-[22px] text-primary" />
                </div>
                <h3 className="text-xs md:text-sm font-semibold text-on-surface">
                  Produtor
                </h3>
                <p className="text-xs text-on-surface-variant leading-snug hidden md:block">
                  Revisa e ajusta a mixagem antes da entrega.
                </p>
              </div>

              <div className="flex flex-col items-center text-center gap-2">
                <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon name="support_agent" filled className="text-[20px] md:text-[22px] text-primary" />
                </div>
                <h3 className="text-xs md:text-sm font-semibold text-on-surface">
                  Atendimento
                </h3>
                <p className="text-xs text-on-surface-variant leading-snug hidden md:block">
                  Acompanha cada pedido do início ao fim.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════ 6 · SEGURANÇA / PAGAMENTO ══════════════ */}
        <section id="seguranca" className="bg-surface-container py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="text-center mb-10 md:mb-12">
              <h2 className="text-2xl md:text-[32px] font-semibold text-on-surface">
                Pagamento Seguro
              </h2>
              <p className="text-base text-on-surface-variant mt-3 max-w-2xl mx-auto leading-relaxed">
                Seu pagamento é processado por plataformas reconhecidas
                mundialmente — Hotmart, Stripe e Cakto — com criptografia de
                ponta a ponta. Não armazenamos dados do seu cartão.
              </p>
            </div>

            {/* Selos das plataformas de pagamento */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              {parceirosPagamento.map((nome) => (
                <span
                  key={nome}
                  className="inline-flex items-center gap-2 bg-surface border border-outline-variant/40 rounded-full px-4 py-2 text-sm font-semibold text-on-surface-variant"
                >
                  <Icon name="verified" filled className="text-[16px] text-primary-container" />
                  {nome}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-center gap-2 text-on-surface-variant text-sm mb-10">
              <Icon name="lock" className="text-[18px] text-primary-container" />
              <span>Pix e cartão de crédito · Criptografia SSL</span>
            </div>

            {/* A música é sua, para sempre */}
            <div className="max-w-xl mx-auto flex items-start gap-3 bg-surface border border-outline-variant/30 rounded-xl p-5">
              <Icon name="favorite" filled className="text-primary text-[22px] mt-0.5 shrink-0" />
              <p className="text-sm text-on-surface-variant leading-relaxed">
                <strong className="text-on-surface">A música é sua:</strong>{" "}
                depois da entrega, o arquivo é 100% seu — sem restrição de uso
                ou prazo de posse. Você pode ouvir, baixar e compartilhar como
                quiser.
              </p>
            </div>
          </div>
        </section>

        {/* ══════════════ 7 · PREÇO ══════════════ */}
        <section id="preco" className="bg-background py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-2xl md:text-[32px] font-semibold text-on-surface">
                Quanto Custa
              </h2>
              <p className="text-base text-on-surface-variant mt-3 max-w-xl mx-auto leading-relaxed">
                Um presente inesquecível por um valor acessível. Sem taxas
                escondidas.
              </p>
            </div>

            <div className="relative max-w-md mx-auto">
              {/* brilho suave e único por trás do card — chama atenção sem exagero */}
              <div
                aria-hidden="true"
                className="price-card-glow absolute -inset-4 rounded-[2rem] bg-primary-container/25 blur-2xl"
              />

              <div className="relative bg-surface rounded-xl soft-shadow border border-outline-variant/30 overflow-hidden price-card-ring">
                <div className="bg-primary-container px-8 py-6 text-center">
                  <p className="text-on-primary text-sm font-semibold uppercase tracking-wider mb-1">
                    Música Personalizada
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-on-primary text-[32px] md:text-[48px] font-bold">
                      R$&nbsp;47
                    </span>
                    <span className="text-on-primary text-xl md:text-2xl font-bold">,90</span>
                  </div>
                  <p className="text-on-primary/80 text-xs mt-1">
                    pagamento único · Pix ou cartão
                  </p>
                </div>

                <div className="px-8 py-8">
                  <ul className="flex flex-col gap-4">
                    {[
                      "Música exclusiva em MP3 (320kbps)",
                      "Letra personalizada com a sua história",
                      "Capa artística da canção",
                      "Entrega em até 6 horas por e-mail",
                      "1 revisão gratuita",
                      "Direitos totais sobre a música após a entrega",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Icon
                          name="check_circle"
                          filled
                          className="text-primary-container text-[22px] mt-0.5"
                        />
                        <span className="text-base text-on-surface">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 p-4 bg-surface-container rounded-lg flex items-center gap-3">
                    <Icon name="verified_user" filled className="text-primary text-[28px]" />
                    <p className="text-sm text-on-surface-variant">
                      <strong className="text-on-surface">Garantia:</strong> não
                      curtiu o resultado? Devolvemos seu dinheiro em até 7 dias.
                    </p>
                  </div>

                  <div className="mt-4 p-4 bg-primary-container/10 rounded-lg flex items-start gap-3">
                    <Icon name="lightbulb" filled className="text-primary-container text-[24px] mt-0.5" />
                    <p className="text-sm text-on-surface-variant">
                      <strong className="text-on-surface">Dica:</strong> quanto
                      mais detalhes e memórias você compartilhar no quiz, mais
                      pessoal e emocionante fica a letra da sua música.
                    </p>
                  </div>

                  <div className="mt-8">
                    <a
                      href="#preco"
                      className="w-full bg-primary-container text-on-primary text-sm font-semibold tracking-wide px-8 py-4 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Icon name="music_note" className="text-[20px]" />
                      Criar Minha Música
                    </a>
                  </div>

                  <p className="text-center text-xs text-on-surface-variant mt-4">
                    Ficou com alguma dúvida?{" "}
                    <a href="#duvidas" className="text-primary font-semibold hover:underline">
                      Veja as perguntas frequentes
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════ 8 · DÚVIDAS ══════════════ */}
        <section id="duvidas" className="bg-surface-container py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="grid md:grid-cols-[280px_1fr] gap-8 md:gap-16">
              <div className="md:sticky md:top-28 self-start flex flex-col gap-3">
                <Icon
                  name="headphones"
                  filled
                  className="text-[36px] text-primary-container/50"
                />
                <h2 className="text-2xl md:text-[32px] font-semibold text-on-surface">
                  Dúvidas
                </h2>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Tudo que você precisa saber antes de encomendar a sua música.
                </p>
              </div>

              <div className="flex flex-col">
                <DuvidaItem
                  isFirst
                  question="Quais estilos musicais vocês produzem?"
                  answer="Produzimos músicas em todos os estilos: Pop, Rock, MPB, Sertanejo, Forró, Arrocha, Arrochanejo, Pagode, Jazz, Gospel, Reggae, Eletrônico e muito mais. Nossos músicos são especialistas em cada gênero."
                />
                <DuvidaItem
                  question="Como funcionam os prazos?"
                  answer="Após a confirmação do pagamento, você recebe sua música personalizada em até 6 horas, no e-mail cadastrado."
                />
                <DuvidaItem
                  question="O que recebo ao final?"
                  answer="Você recebe um arquivo MP3 de alta qualidade. A música é entregue e passa a ser inteiramente sua — o link de download fica disponível por 2 meses, então recomendamos baixar e guardar o arquivo assim que receber."
                />
                <DuvidaItem
                  question="Posso usar a música comercialmente?"
                  answer="Sim! Assim que a música é entregue, você tem direitos totais sobre ela. Pode usar em eventos, redes sociais, campanhas de marca ou qualquer outro propósito, sem restrição de prazo."
                />
                <DuvidaItem
                  question="Preciso saber cantar ou tocar algum instrumento?"
                  answer="Não! Você só precisa responder o quiz contando a história, o estilo e as memórias que quer eternizar. A composição, os vocais e a produção ficam por nossa conta."
                />
                <DuvidaItem
                  question="E se eu não gostar de algo específico na música?"
                  answer="Cada pedido inclui 1 revisão gratuita. Você nos conta o que gostaria de ajustar — letra, ritmo ou interpretação — e produzimos uma nova versão."
                />
                <DuvidaItem
                  question="Como escolho o estilo musical ideal?"
                  answer="No quiz você escolhe entre os gêneros disponíveis e pode citar artistas ou músicas de referência. Isso ajuda nossos compositores a acertar o tom e a sonoridade da sua história."
                />
                <DuvidaItem
                  question="Vocês guardam os dados do meu pagamento?"
                  answer="Não. O pagamento é processado diretamente pelas plataformas Hotmart, Stripe ou Cakto, com criptografia SSL de ponta a ponta. Não temos acesso nem armazenamos dados do seu cartão."
                />
              </div>

              <div className="md:col-start-2 mt-2">
                <p className="text-sm text-on-surface-variant">
                  Não encontrou o que procurava?{" "}
                  <a
                    href="mailto:contato@fazminhamusica.com.br"
                    className="text-primary font-semibold hover:underline"
                  >
                    Mande sua pergunta pra gente
                  </a>{" "}
                  — respondemos rapidinho.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ══════════════ 9 · RODAPÉ ══════════════ */}
      <footer className="bg-[#FBFBFB] w-full pt-16 pb-12 border-t border-outline-variant/30">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-outline-variant/20">
            <div className="lg:col-span-2 flex flex-col gap-4">
              <Wordmark className="text-2xl md:text-3xl" />
              <p className="text-sm text-on-surface-variant leading-relaxed max-w-sm">
                Criamos músicas personalizadas. Cada composição é única, criada especialmente para emocionar quem você ama.
              </p>
              <a
                href="mailto:contato@fazminhamusica.com.br"
                className="text-sm text-primary font-medium hover:underline flex items-center gap-1.5 mt-1"
              >
                <Icon name="mail" className="text-[18px]" />
                contato@fazminhamusica.com.br
              </a>
            </div>

            <div className="flex flex-col gap-3 md:pt-2 lg:pt-2">
              <h4 className="text-sm font-semibold text-on-surface uppercase tracking-wider">
                Links Rápidos
              </h4>
              <ul className="flex flex-col gap-2.5 text-sm text-on-surface-variant">
                <li>
                  <a
                    href="https://www.fazminhamusica.com/?utm_source=www.google.com"
                    className="hover:text-primary transition-colors"
                  >
                    Início
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.fazminhamusica.com/quiz?utm_source=www.google.com"
                    className="hover:text-primary transition-colors"
                  >
                    Criar Música
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.fazminhamusica.com/precos?utm_source=www.google.com"
                    className="hover:text-primary transition-colors"
                  >
                    Preços
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 md:pt-2 lg:pt-2">
              <h4 className="text-sm font-semibold text-on-surface uppercase tracking-wider">
                Suporte
              </h4>
              <ul className="flex flex-col gap-2.5 text-sm text-on-surface-variant">
                <li>
                  <a
                    href="https://www.fazminhamusica.com/?utm_source=www.google.com#faq"
                    className="hover:text-primary transition-colors"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.fazminhamusica.com/termos?utm_source=www.google.com"
                    className="hover:text-primary transition-colors"
                  >
                    Termos
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.fazminhamusica.com/privacidade?utm_source=www.google.com"
                    className="hover:text-primary transition-colors"
                  >
                    Privacidade
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 md:pt-2 lg:pt-2">
              <h4 className="text-sm font-semibold text-on-surface uppercase tracking-wider">
                Contato
              </h4>
              <p className="text-sm text-on-surface-variant">
                Dúvidas ou suporte? Fale com a gente:
              </p>
              <a
                href="mailto:contato@fazminhamusica.com.br"
                className="text-sm text-primary font-medium hover:underline break-all"
              >
                contato@fazminhamusica.com.br
              </a>
            </div>
          </div>

          <div className="pt-8 text-center text-xs text-on-surface-variant/70">
            <p>© 2026 Faz Minha Música. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          right: 100%;
          bottom: -4px;
          height: 2px;
          border-radius: 999px;
          background: currentColor;
          opacity: 0;
          transition: right 0.25s ease, opacity 0.25s ease;
        }
        .nav-link:hover::after {
          right: 0;
          opacity: 0.6;
        }
        .price-card-glow {
          animation: priceGlowPulse 4.5s ease-in-out infinite;
        }
        @keyframes priceGlowPulse {
          0%,
          100% {
            opacity: 0.35;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.04);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .price-card-glow {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}