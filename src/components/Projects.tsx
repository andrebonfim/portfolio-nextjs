import Image from 'next/image'
import { projects } from '@/lib/data'

export default function Projects() {
  const featured = projects.find((p) => p.featured)

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6">

        <div className="flex items-baseline gap-3 sm:gap-4 mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Projetos</h2>
          <span className="font-mono text-xs text-[#444]">// selected work</span>
        </div>

        {/* Featured: Game Veredito */}
        {featured && (
          <div className="project-card featured relative border border-[#1f1f1f] rounded-2xl p-5 sm:p-8 mb-5 sm:mb-6 overflow-hidden cursor-pointer accent-glow">
            <div className="featured-line absolute top-0 left-0 right-0" />

            <div className="flex items-center gap-2 mb-5">
              <span className="font-mono text-[10px] tracking-widest uppercase accent">destaque</span>
              <span className="font-mono text-[10px] text-[#333]">·</span>
              <span className="font-mono text-[10px] tracking-widest uppercase text-[#555]">projeto principal</span>
            </div>

            <div className="lg:flex items-start gap-10 flex flex-col lg:flex-row">
              {/* Text */}
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">{featured.name}</h3>
                <p className="text-[#6b6b6b] leading-relaxed mb-6 max-w-xl">{featured.description}</p>

                {/* Stack badges */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {featured.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#141414] border border-[#222] text-[#888]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-5">
                  {featured.github && (
                    <a
                      href={featured.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-[#a1a1a1] hover:text-white transition-colors group"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                      </svg>
                      GitHub
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </a>
                  )}
                  {featured.demo && (
                    <a
                      href={featured.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm accent font-medium hover:opacity-80 transition-opacity group"
                    >
                      Ver demo
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              {/* Screenshot */}
              {featured.screenshot && (
                <div className="hidden lg:block flex-shrink-0 w-72 mt-1 relative" style={{ height: '176px' }}>
                  <Image
                    src={featured.screenshot}
                    alt={`${featured.name} UI`}
                    fill
                    className="rounded-xl border border-[#1f1f1f] object-cover object-top"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Other projects */}
        {(() => {
          const others = projects.filter((p) => !p.featured)
          if (others.length === 0) return null
          const isOdd = others.length % 2 !== 0
          const gridCols = others.length >= 3
            ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5'
            : 'grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5'
          return (
            <div className={gridCols}>
              {others.map((project) => (
                <div
                  key={project.id}
                  className="project-card border border-[#1a1a1a] rounded-xl p-6 cursor-pointer flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] tracking-widest text-[#444] uppercase">projeto</span>
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <svg width="12" height="12" viewBox="0 0 10 10" fill="none" className="text-[#333] hover:text-[#666]">
                          <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        </svg>
                      </a>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2 tracking-tight">{project.name}</h3>
                  <p className="text-sm text-[#555] leading-relaxed mb-5 flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#141414] border border-[#1e1e1e] text-[#666]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-[#a1a1a1] hover:text-white transition-colors group">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                        </svg>
                        GitHub
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        </svg>
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs accent font-medium hover:opacity-80 transition-opacity group">
                        Ver demo
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              ))}
              {isOdd && (
                <div className="border border-dashed border-[#141414] rounded-xl p-6 flex flex-col items-center justify-center text-center opacity-30 cursor-default min-h-[180px]">
                  <span className="font-mono text-[10px] text-[#555] tracking-widest uppercase mb-1">em breve</span>
                  <span className="font-mono text-[11px] text-[#333]">próximo projeto_</span>
                </div>
              )}
            </div>
          )
        })()}

        {/* More coming */}
        <div className="mt-4 border border-dashed border-[#1a1a1a] rounded-xl p-6 flex items-center justify-center opacity-40">
          <span className="font-mono text-[11px] text-[#555] tracking-widest">mais projetos em breve ...</span>
        </div>

      </div>
    </section>
  )
}
