import Link from 'next/link'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-14">
      <div className="dot-grid absolute inset-0 opacity-40" />
      <div className="hero-fade absolute inset-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent" />

      <div className="max-w-[1140px] mx-auto px-5 sm:px-6 w-full relative z-10 py-20 sm:py-32">
        <div className="max-w-2xl">

          {/* Available badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1e1e1e] bg-[#111] mb-7 fade-up fade-up-1">
            <span className="pulse-dot w-1.5 h-1.5 rounded-full accent-bg inline-block" />
            <span className="font-mono text-[11px] text-[#888] tracking-wide">aberto a oportunidades</span>
          </div>

          {/* Label + spinning asterisk */}
          <div className="flex items-center gap-3 mb-6 sm:mb-8 fade-up fade-up-2">
            <span className="font-mono text-[10px] sm:text-xs tracking-widest text-[#555] uppercase">Engenheiro de Software</span>
            <span className="w-8 sm:w-12 h-px bg-[#2a2a2a]" />
            <span className="spin-slow inline-block accent font-mono text-sm select-none">✳</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-[-0.03em] text-white mb-5 sm:mb-6 fade-up fade-up-2">
            Olá, sou André<span className="accent">.</span><br />
            Construo sistemas que <span className="accent">funcionam</span><span className="cursor accent">_</span>
          </h1>

          {/* Subline */}
          <p className="text-base sm:text-lg text-[#6b6b6b] leading-relaxed mb-8 sm:mb-10 max-w-lg fade-up fade-up-3">
            Engenheiro de Software com background em infraestrutura de TI.
            Atuo com Python, FastAPI e Django — focado em vagas remotas.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 fade-up fade-up-4">
            <Link href="#projects" className="btn-accent px-5 py-3 rounded-lg text-sm inline-flex items-center justify-center gap-2">
              Ver projetos
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link href="#contact" className="btn-outline px-5 py-3 rounded-lg text-sm text-center">
              Entrar em contato
            </Link>
          </div>
        </div>

        {/* Floating stack ticker — bottom right, desktop only */}
        <div className="absolute right-0 bottom-0 hidden lg:flex flex-col items-end gap-1.5 pb-8">
          <span className="font-mono text-[10px] text-[#333] tracking-widest uppercase mb-1">current stack</span>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#3d3d3d]">Python</span>
            <span className="font-mono text-[10px] text-[#222]">/</span>
            <span className="font-mono text-xs text-[#3d3d3d]">Django</span>
            <span className="font-mono text-[10px] text-[#222]">/</span>
            <span className="font-mono text-xs text-[#3d3d3d]">PostgreSQL</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#2a2a2a]">FastAPI</span>
            <span className="font-mono text-[10px] text-[#1e1e1e]">/</span>
            <span className="font-mono text-xs text-[#2a2a2a]">Jinja2</span>
            <span className="font-mono text-[10px] text-[#1e1e1e]">/</span>
            <span className="font-mono text-xs text-[#2a2a2a]">HTMX</span>
          </div>
        </div>
      </div>
    </section>
  )
}
