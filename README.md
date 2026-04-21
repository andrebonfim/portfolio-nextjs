# Portfolio — Next.js 16+

Código-fonte do meu portfólio profissional, desenvolvido como uma aplicação web moderna com foco em alta performance (Lighthouse 100), SEO e design minimalista. 

A arquitetura foi projetada para separar completamente a camada de dados (Data Layer) da camada de interface (UI), garantindo facilidade de manutenção e escalabilidade na adição de novos projetos.

## 🛠️ Arquitetura e Decisões Técnicas

* **Framework:** Next.js 16 (App Router). Renderização Server-Side (SSR) por padrão, otimizando o carregamento inicial.
* **Client Components Limitados:** O uso da diretiva `'use client'` foi estritamente limitado a componentes que necessitam de interatividade no navegador (ex: `ScrollTop`).
* **Data-Driven UI:** Todo o conteúdo dinâmico (Projetos, Stack, Links de Contato) é injetado via `src/lib/data.ts`. A interface apenas mapeia os dados, sem hardcode no JSX.
* **Estilização:** Tailwind CSS v4. Zero bibliotecas de componentes externas pesadas (como Material UI ou Bootstrap). Toda a estilização e responsividade foram construídas via Utility Classes nativas.
* **Otimização de Assets:** Uso intensivo do componente `<Image>` do Next.js para *Lazy Loading* e otimização automática para o formato WebP.

## 📂 Estrutura de Diretórios

```
src/
├── app/
│   ├── globals.css      # Variáveis CSS e reset do Tailwind
│   ├── layout.tsx       # Root layout (Metadata e Fontes)
│   └── page.tsx         # Ponto de entrada (Montagem dos blocos)
├── components/          # Componentes isolados (Hero, Projects, Contact, etc.)
└── lib/
    └── data.ts          # Fonte da verdade (Base de dados estática do site)
```

## 🚀 Como rodar localmente

Pré-requisitos: Node.js 20+ instalado.

1. Clone o repositório:
`git clone https://github.com/andrebonfim/portfolio-nextjs.git`

2. Entre no diretório:
`cd portfolio-nextjs`

3. Instale as dependências:
`npm install`

4. Inicie o servidor de desenvolvimento:
`npm run dev`

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.
