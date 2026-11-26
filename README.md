# Matheus Silvano

Site pessoal de Matheus Silvano, desenvolvedor de IA & software: **https://matheussilvano.tech**

React + Vite com pré-renderização: cada página é gerada como HTML completo no build (o Google lê tudo sem executar JavaScript) e depois o React hidrata a página.

## Páginas

| URL | Conteúdo |
| --- | --- |
| `/` · `/en/` · `/es/` | Página inicial em português, inglês e espanhol (com `hreflang`) |
| `/projetos/` | Todos os projetos |
| `/projetos/<slug>/` | Uma página por projeto (gerada a partir de `data/site-data.js`) |
| `/trajetoria/` | Experiência, formação e recomendações |
| `/cursos/` | Cursos e certificações |
| `/artigos/` | Aparece automaticamente quando houver artigos em `data/articles.js` |

## Estrutura

- `data/site-config.js`: domínio, perfis (GitHub, LinkedIn, Instagram), contato e empresas.
- `data/site-data.js`: textos (pt/en/es), projetos, experiência, recomendações e cursos.
- `data/routes.js`: lista de URLs indexáveis (usada pelo pré-render e pelo roteador).
- `seo/head.js`: title, description, canonical, Open Graph, Twitter Cards e JSON-LD por página.
- `scripts/prerender.mjs`: gera o HTML de cada rota, `404.html`, `sitemap.xml` e `robots.txt`.
- `scripts/build-assets.mjs`: gera favicons, imagem de compartilhamento e versões WebP (`npm run assets`).
- `public/assets/brand/`: logo MS (SVG) e ícones.
- `tests/seo.test.mjs`: verificações de SEO sobre o build.

## Comandos

Requer Node.js 20.19 ou superior.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build + pré-render em dist/
npm test         # testes de SEO (rodar depois do build)
npm run assets   # regenerar ícones, imagem OG e WebP
```

## Deploy

Cada push na `main` faz build, roda os testes e publica no GitHub Pages (`.github/workflows/pages.yml`). Configuração manual de DNS e Google Search Console: [docs/seo-e-dominio.md](docs/seo-e-dominio.md).
