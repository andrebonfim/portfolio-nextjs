export default function Footer() {
  return (
    <footer className="border-t border-[#0f0f0f] py-8">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-[#333]">
          © 2026 André Luis Bonfim — feito com café · <span className="accent">Next.js</span> · <span className="accent">Tailwind</span> · <span className="accent">TypeScript</span>
        </span>
        <span
          className="font-mono text-[10px] text-[#1e1e1e] hover:text-[#444] transition-colors cursor-default select-none"
          title="você achou o easter egg 🐣"
        >
          rm -rf bugs/
        </span>
      </div>
    </footer>
  )
}
