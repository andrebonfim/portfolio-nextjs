import { contact } from '@/lib/data'

export default function Contact() {
  const links = [
    {
      href: contact.github,
      label: 'GitHub',
      sub: contact.github.replace('https://', '').replace('www.', ''),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-[#555] group-hover:text-white transition-colors">
          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.009-.868-.014-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
        </svg>
      ),
    },
    {
      href: contact.linkedin,
      label: 'LinkedIn',
      sub: contact.linkedin.replace('https://', '').replace('www.', ''),
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-[#555] group-hover:text-white transition-colors">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      href: `mailto:${contact.email}`,
      label: 'E-mail',
      sub: contact.email,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-[#555] group-hover:text-white transition-colors">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
  ]

  const arrowIcon = (
    <svg width="12" height="12" viewBox="0 0 10 10" fill="none" className="text-[#333] group-hover:text-[#666] transition-colors">
      <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-[#111]">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6">
        <div className="max-w-xl">
          <div className="flex items-baseline gap-3 sm:gap-4 mb-4">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">Contato</h2>
            <span className="font-mono text-xs text-[#444]">// vamos conversar</span>
          </div>
          <p className="text-[#555] mb-10 text-sm leading-relaxed">
            Disponível para oportunidades remotas em desenvolvimento backend e full-stack.
            Respondo rápido — ProtonMail ou LinkedIn.
          </p>

          <div className="flex flex-col gap-3">
            {links.map(({ href, label, sub, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="contact-link group flex items-center justify-between px-5 py-4 rounded-xl border border-[#1a1a1a] transition-all"
              >
                <div className="flex items-center gap-4">
                  {icon}
                  <div>
                    <div className="text-sm font-medium text-[#c5c5c5] group-hover:text-white transition-colors">{label}</div>
                    <div className="font-mono text-[11px] text-[#444]">{sub}</div>
                  </div>
                </div>
                {arrowIcon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
