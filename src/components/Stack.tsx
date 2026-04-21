import { stackItems } from '@/lib/data'

export default function Stack() {
  return (
    <section id="stack" className="py-20 sm:py-28 border-t border-[#111]">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6">

        <div className="flex items-baseline gap-3 sm:gap-4 mb-10 sm:mb-14">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Stack</h2>
          <span className="font-mono text-xs text-[#444]">// ferramentas do dia a dia</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
          {Object.entries(stackItems).map(([category, items]) => (
            <div key={category}>
              <span className="stack-category block mb-5">{category}</span>
              <div className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <div
                    key={item}
                    className="skill-chip flex items-center gap-3 px-3 py-2.5 rounded-lg border border-[#1a1a1a] cursor-default"
                  >
                    <span className="font-mono text-[10px] accent opacity-50">▸</span>
                    <span className="text-sm text-[#c5c5c5] font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
