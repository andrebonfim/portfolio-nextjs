export const projects = [
  {
    id: 'game-veredito',
    name: 'Game Veredito',
    description:
      'App web que analisa jogos da Steam com IA e dá um veredicto de compra. Cole o link de qualquer jogo, receba uma análise honesta baseada em reviews reais — sem marketing, em segundos.',
    stack: ['FastAPI', 'HTMX', 'Jinja2', 'Tailwind', 'Gemini 2.5 Flash', 'Pydantic'],
    github: 'https://github.com/andrebonfim/game-veredito',
    demo: '',
    featured: true,
    screenshot: '/game-veredito-screenshot.png',
  },
  {
    id: 'erp-industrial',
    name: 'ERP Industrial (NDA)',
    description: 'Sistema de gestão para empresa do setor elétrico. Otimizei a logística e faturamento construindo o motor de orçamentos e pedidos. Implementei filtros relacionais complexos, integração de estoque em tempo real e geração de relatórios em PDF.',
    stack: ['Python', 'Django', 'PostgreSQL', 'Bootstrap'],
    github: '',
    demo: '',
    featured: false,
    screenshot: null,
  },
]

export const stackItems: Record<string, string[]> = {
  Backend: ['Python', 'Django', 'FastAPI'],
  Frontend: ['HTMX', 'Jinja2', 'Tailwind'],
  'Banco de dados': ['PostgreSQL'],
  'DevOps / Tools': ['Git', 'Linux'],
}

export const contact = {
  github: 'https://github.com/andrebonfim',
  linkedin: 'https://linkedin.com/in/andreluisbonfim',
  email: 'andrebonfim@pm.me',
}
