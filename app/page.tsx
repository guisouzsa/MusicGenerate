"use client";

import { useState, useRef } from "react";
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

/* ── FAQ / Dúvidas Item ─────────────────────────────── */
function DuvidaItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-surface rounded-lg border border-outline-variant/40 soft-shadow overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer group"
      >
        <span className="text-base md:text-lg font-semibold text-on-surface group-hover:text-primary transition-colors pr-4">
          {question}
        </span>
        <span
          className={`text-primary-container text-[26px] shrink-0 transition-transform duration-300 ${
            open ? "rotate-45" : ""
          }`}
        >
          <Icon name="add" />
        </span>
      </button>
      <div className={`faq-answer ${open ? "open" : ""}`}>
        <div>
          <p className="text-base text-on-surface-variant px-6 pb-5 leading-relaxed">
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { href: "#como-funciona", label: "Como Funciona" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#seguranca", label: "Segurança" },
    { href: "#preco", label: "Preço" },
    { href: "#duvidas", label: "Dúvidas" },
  ];

  const closeMobile = () => setMobileMenuOpen(false);

  // Drag com o mouse no carrossel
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

  // Espaço reservado para imagens de depoimentos
  const printsFotos = [
    { id: 1, imagem: "" },
    { id: 2, imagem: "" },
    { id: 3, imagem: "" },
    { id: 4, imagem: "" },
    { id: 5, imagem: "" },
    { id: 6, imagem: "" },
  ];

  return (
    <>
      {/* ══════════════ NAVBAR ══════════════ */}
      <nav className="fixed top-0 w-full z-50 bg-surface/95 backdrop-blur-md border-b border-outline-variant/40">
        <div className="max-w-[1280px] mx-auto px-6 h-24 md:h-28 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center select-none py-2">
            <Image
              src="/LogoPrincipal.png"
              alt="Faz Minha Música"
              width={360}
              height={100}
              className="h-16 sm:h-20 md:h-24 w-auto object-contain"
              priority
            />
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-semibold tracking-wide text-on-surface-variant hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA Unificado */}
          <a
            href="#preco"
            className="hidden md:inline-flex bg-primary-container text-on-primary text-sm font-semibold tracking-wide px-6 py-3 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-200"
          >
            Criar Minha Música
          </a>

          <button
            className="md:hidden text-primary cursor-pointer"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Abrir menu"
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} className="text-[32px]" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-surface border-b border-outline-variant/40 absolute w-full">
            <div className="flex flex-col p-6 gap-5">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={closeMobile}
                  className="text-sm font-semibold tracking-wide text-on-surface-variant"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#preco"
                onClick={closeMobile}
                className="bg-primary-container text-on-primary text-sm font-semibold tracking-wide px-6 py-3 rounded-lg text-center"
              >
                Criar Minha Música
              </a>
            </div>
          </div>
        )}
      </nav>

      <main className="pt-24 md:pt-28">
        {/* ══════════════ 1 · HERO ══════════════ */}
        <section className="bg-background">
          <div className="max-w-[1280px] mx-auto px-6 py-16 md:py-28 grid md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <h1 className="text-[32px] md:text-[48px] font-bold leading-tight tracking-tight text-on-surface">
                Transforme sentimentos
                <br className="hidden md:block" /> em uma música{" "}
                <span className="text-primary-container">única.</span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-lg leading-relaxed">
                Presenteie quem você ama com uma canção feita sob medida —
                composta e produzida exclusivamente para contar a história de
                vocês.
              </p>
              <div className="pt-2">
                <a
                  href="#preco"
                  className="inline-flex items-center gap-2 bg-primary-container text-on-primary text-sm font-semibold tracking-wide px-8 py-4 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-200"
                >
                  <Icon name="music_note" className="text-[20px]" />
                  Criar Minha Música
                </a>
              </div>
            </div>

            {/* Imagem do Hero */}
            <div className="rounded-xl overflow-hidden h-[320px] md:h-[480px] soft-shadow bg-surface-container flex items-center justify-center order-first md:order-last border border-outline-variant/30">
              <Icon
                name="headphones"
                filled
                className="text-[80px] text-primary-container/60"
              />
            </div>
          </div>
        </section>

        {/* ══════════════ 2 · COMO FUNCIONA ══════════════ */}
        <section id="como-funciona" className="bg-surface-container py-16 md:py-24">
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
              {/* Passo 1 */}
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

              {/* Passo 2 */}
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

              {/* Passo 3 */}
              <div className="flex flex-col gap-4 bg-surface p-8 rounded-xl soft-shadow border border-white/80 hover:shadow-lg transition-shadow duration-300">
                <div className="w-14 h-14 rounded-lg bg-primary-container/15 flex items-center justify-center">
                  <Icon name="mail" filled className="text-[32px] text-primary-container" />
                </div>
                <h3 className="text-xl font-semibold text-on-surface">
                  3. Receba por E-mail
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  Você recebe o MP3 em alta qualidade direto no e-mail em até 6
                  horas, pronto pra ouvir, baixar e presentear.
                </p>
              </div>
            </div>

            {/* CTA Unificado */}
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

        {/* ══════════════ 3 · PROVA SOCIAL (SCROLL DE FOTOS) ══════════════ */}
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

            {/* Container com Setas Laterais Flutuantes Sem Fundo */}
            <div className="relative">
              {/* Seta Lateral Esquerda */}
              <button
                onClick={() => scrollCarousel("left")}
                aria-label="Voltar depoimento"
                className="hidden md:flex absolute -left-7 lg:-left-10 top-1/2 -translate-y-1/2 z-20 text-on-surface-variant/80 hover:text-primary active:scale-90 hover:scale-110 transition-all cursor-pointer select-none p-1"
              >
                <Icon name="chevron_left" className="text-[46px] lg:text-[54px]" />
              </button>

              {/* Seta Lateral Direita */}
              <button
                onClick={() => scrollCarousel("right")}
                aria-label="Avançar depoimento"
                className="hidden md:flex absolute -right-7 lg:-right-10 top-1/2 -translate-y-1/2 z-20 text-on-surface-variant/80 hover:text-primary active:scale-90 hover:scale-110 transition-all cursor-pointer select-none p-1"
              >
                <Icon name="chevron_right" className="text-[46px] lg:text-[54px]" />
              </button>

              {/* Carrossel Limpo com Quadros Brancos (Prontos para Fotos) */}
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
                    className="snap-center shrink-0 w-[270px] sm:w-[290px] md:w-[310px] aspect-[9/16] bg-surface rounded-2xl border border-outline-variant/30 soft-shadow overflow-hidden relative group hover:shadow-xl hover:border-primary-container/40 transition-all duration-300 pointer-events-none sm:pointer-events-auto flex items-center justify-center"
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

            {/* Dica visual de scroll no mobile */}
            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-on-surface-variant md:hidden">
              <Icon name="swipe" className="text-[16px] text-primary-container" />
              <span>Deslize para ver mais fotos</span>
            </div>
          </div>
        </section>

        {/* ══════════════ 4 · SEGURANÇA ══════════════ */}
        <section id="seguranca" className="bg-surface-container py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-2xl md:text-[32px] font-semibold text-on-surface">
                Pagamento Seguro
              </h2>
              <p className="text-base text-on-surface-variant mt-3 max-w-2xl mx-auto leading-relaxed">
                Seu pagamento é processado por plataformas reconhecidas
                mundialmente, com criptografia de ponta a ponta. Não armazenamos
                dados do seu cartão.
              </p>
            </div>

            {/* Logos dos processadores */}
            <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
              {/* Hotmart */}
              <div className="flex flex-col items-center gap-3 opacity-75 hover:opacity-100 transition-opacity">
                <div className="h-12 flex items-center justify-center">
                  <svg viewBox="0 0 120 30" className="h-8 w-auto" aria-label="Hotmart">
                    <text
                      x="0"
                      y="24"
                      fontFamily="Montserrat, sans-serif"
                      fontWeight="700"
                      fontSize="24"
                      fill="#89502C"
                    >
                      Hotmart
                    </text>
                  </svg>
                </div>
              </div>

              {/* Stripe */}
              <div className="flex flex-col items-center gap-3 opacity-75 hover:opacity-100 transition-opacity">
                <div className="h-12 flex items-center justify-center">
                  <svg viewBox="0 0 100 30" className="h-8 w-auto" aria-label="Stripe">
                    <text
                      x="0"
                      y="24"
                      fontFamily="Montserrat, sans-serif"
                      fontWeight="700"
                      fontSize="24"
                      fill="#89502C"
                    >
                      Stripe
                    </text>
                  </svg>
                </div>
              </div>

              {/* Cakto */}
              <div className="flex flex-col items-center gap-3 opacity-75 hover:opacity-100 transition-opacity">
                <div className="h-12 flex items-center justify-center">
                  <svg viewBox="0 0 100 30" className="h-8 w-auto" aria-label="Cakto">
                    <text
                      x="0"
                      y="24"
                      fontFamily="Montserrat, sans-serif"
                      fontWeight="700"
                      fontSize="24"
                      fill="#89502C"
                    >
                      Cakto
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Selo reforço */}
            <div className="flex items-center justify-center gap-2 mt-10 text-on-surface-variant text-sm">
              <Icon name="lock" className="text-[18px] text-primary-container" />
              <span>Pix e cartão de crédito · Criptografia SSL</span>
            </div>
          </div>
        </section>

        {/* ══════════════ 5 · PREÇO ══════════════ */}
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

            <div className="max-w-md mx-auto bg-surface rounded-xl soft-shadow border border-outline-variant/30 overflow-hidden">
              {/* Cabeçalho */}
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

              {/* Inclusos */}
              <div className="px-8 py-8">
                <ul className="flex flex-col gap-4">
                  {[
                    "Música exclusiva em MP3 (320kbps)",
                    "Letra personalizada com a sua história",
                    "Capa artística da canção",
                    "Entrega em até 6 horas por e-mail",
                    "1 revisão gratuita",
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

                {/* CTA Unificado */}
                <div className="mt-8">
                  <a
                    href="#preco"
                    className="w-full bg-primary-container text-on-primary text-sm font-semibold tracking-wide px-8 py-4 rounded-lg hover:opacity-90 active:scale-[0.97] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Icon name="music_note" className="text-[20px]" />
                    Criar Minha Música
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════ 6 · DÚVIDAS ══════════════ */}
        <section id="duvidas" className="bg-surface-container py-16 md:py-24">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-2xl md:text-[32px] font-semibold text-on-surface">
                Dúvidas
              </h2>
            </div>

            <div className="max-w-3xl mx-auto flex flex-col gap-4">
              <DuvidaItem
                question="Quais estilos musicais vocês produzem?"
                answer="Produzimos músicas em todos os estilos: Pop, Rock, MPB, Sertanejo, Forró, Arrocha, Arrochanejo, Pagode, Jazz, Gospel, Reggae, Eletrônico e muito mais. Nossos músicos são especialistas em cada gênero."
              />
              <DuvidaItem
                question="Como funcionam os prazos?"
                answer="Após a confirmação do pagamento, você recebe sua música personalizada em até 6 horas, no e-mail cadastrado."
              />
              <DuvidaItem
                question="O que recebo ao final?"
                answer="Você recebe um arquivo MP3 de alta qualidade. Você tem 2 meses para baixar a música pelo link enviado."
              />
              <DuvidaItem
                question="Posso usar a música comercialmente?"
                answer="Sim! Você tem direitos totais sobre a música criada. Pode usar em eventos, redes sociais, campanhas de marca ou qualquer outro propósito."
              />
            </div>
          </div>
        </section>
      </main>

      {/* ══════════════ 7 · RODAPÉ ══════════════ */}
      <footer className="bg-[#FBFBFB] w-full pt-16 pb-12 border-t border-outline-variant/30">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-outline-variant/20">
            {/* Coluna 1 & 2: Logo + Descrição */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div className="flex items-center -ml-2">
                <Image
                  src="/LogoPrincipal.png"
                  alt="Faz Minha Música"
                  width={340}
                  height={95}
                  className="h-16 sm:h-20 md:h-24 w-auto object-contain"
                />
              </div>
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

            {/* Coluna 3: Links Rápidos (Alinhado com a descrição) */}
            <div className="flex flex-col gap-3 md:pt-16 lg:pt-20">
              <h4 className="text-sm font-semibold text-on-surface uppercase tracking-wider">
                Links Rápidos
              </h4>
              <ul className="flex flex-col gap-2.5 text-sm text-on-surface-variant">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#preco" className="hover:text-primary transition-colors">
                    Criar Música
                  </a>
                </li>
                <li>
                  <a href="#preco" className="hover:text-primary transition-colors">
                    Preços
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 4: Suporte (Alinhado com a descrição) */}
            <div className="flex flex-col gap-3 md:pt-16 lg:pt-20">
              <h4 className="text-sm font-semibold text-on-surface uppercase tracking-wider">
                Suporte
              </h4>
              <ul className="flex flex-col gap-2.5 text-sm text-on-surface-variant">
                <li>
                  <a href="#duvidas" className="hover:text-primary transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Termos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacidade
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 5: Contato (Alinhado com a descrição) */}
            <div className="flex flex-col gap-3 md:pt-16 lg:pt-20">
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

          {/* Linha inferior de Copyright Centralizada */}
          <div className="pt-8 text-center text-xs text-on-surface-variant/70">
            <p>© 2026 Faz Minha Música. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
