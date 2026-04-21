export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-[#0f0f0f]">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20 items-start">

          {/* Left: label */}
          <div className="flex lg:flex-col items-center lg:items-start gap-4 lg:gap-0">
            <div className="flex items-baseline gap-3">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Sobre</h2>
              <span className="font-mono text-xs text-[#444]">//</span>
            </div>
            <div className="about-line hidden lg:block mt-6 self-stretch h-32" />
          </div>

          {/* Right: bio */}
          <div>
            <p className="text-[#a1a1a1] text-base sm:text-lg leading-relaxed mb-5">
              Engenheiro de Software recém-formado com sólida experiência em infraestrutura de TI —
              suporte, redes, servidores Linux, diagnóstico em ambiente de produção.
            </p>
            <p className="text-[#6b6b6b] text-sm sm:text-base leading-relaxed mb-8">
              Essa base técnica me faz entender sistemas de ponta a ponta: do servidor à interface.
              Hoje construo aplicações web com Python, FastAPI e Django, com foco em
              código limpo, performance e entrega real.
            </p>

            {/* Mini stats */}
            <div className="flex flex-wrap gap-8">
              <div>
                <div className="text-2xl font-semibold text-white tracking-tight">1<span className="accent">+</span></div>
                <div className="font-mono text-[11px] text-[#555] mt-0.5">projeto autoral</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-white tracking-tight">100<span className="accent">%</span></div>
                <div className="font-mono text-[11px] text-[#555] mt-0.5">remoto</div>
              </div>
            </div>

            <div className="mt-8 font-mono text-[11px] text-[#333]">
              {'// este site foi construído com '}
              <span className="accent">Next.js</span>
              {' · '}
              <span className="accent">Tailwind CSS</span>
              {' · '}
              <span className="accent">TypeScript</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
