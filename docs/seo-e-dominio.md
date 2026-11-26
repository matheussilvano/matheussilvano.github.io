# Domínio, DNS e Google Search Console

Domínio oficial: **https://matheussilvano.tech** (registrado na Hostinger, hospedado no GitHub Pages pelo repositório `matheussilvano/matheussilvano.github.io`).

## 1. DNS na Hostinger (já configurado em 26/11/2026)

Painel: hPanel → Domínios → `matheussilvano.tech` → DNS / Nameservers. Nameservers da Hostinger (`*.dns-parking.com`).

| Tipo | Nome | Conteúdo | TTL |
| --- | --- | --- | --- |
| A | @ | 185.199.108.153 | 300 |
| A | @ | 185.199.109.153 | 300 |
| A | @ | 185.199.110.153 | 300 |
| A | @ | 185.199.111.153 | 300 |
| CNAME | www | matheussilvano.github.io | 300 |

O registro A antigo da Hostinger (`2.57.91.91`) foi removido. Opcional (IPv6): adicionar registros AAAA em `@` para `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` e `2606:50c0:8003::153`.

Conferir:

```bash
dig +short matheussilvano.tech        # os 4 IPs 185.199.10x.153
dig +short www.matheussilvano.tech    # matheussilvano.github.io + IPs
```

## 2. GitHub Pages

Repositório → Settings → Pages:

1. **Custom domain**: `matheussilvano.tech` (já definido). O arquivo `public/CNAME` mantém o mesmo valor no build.
2. Aguardar o certificado (aparece "DNS check successful") e marcar **Enforce HTTPS**.
3. Recomendado: **verificar o domínio** em GitHub → Settings (do perfil) → Pages → *Add a domain*. O GitHub pede um registro TXT `_github-pages-challenge-matheussilvano` com um código; adicionar esse TXT na Hostinger. Isso impede que outra conta use o domínio.

`matheussilvano.github.io` passa a redirecionar (301) para `matheussilvano.tech` automaticamente.

## 3. Google Search Console

1. Acesse https://search.google.com/search-console e clique em **Adicionar propriedade**.
2. Escolha **Domínio** e digite `matheussilvano.tech` (cobre http/https e www).
3. O Google mostra um registro TXT (`google-site-verification=...`). Na Hostinger, adicione:
   - Tipo `TXT`, Nome `@`, Conteúdo = o valor copiado, TTL 300.
4. Volte ao Search Console e clique em **Verificar** (pode levar alguns minutos).
5. Em **Sitemaps**, envie `https://matheussilvano.tech/sitemap.xml`.
6. Em **Inspeção de URL**, inspecione `https://matheussilvano.tech/` e clique em **Solicitar indexação**. Repita para `/projetos/` e `/trajetoria/`.
7. Se a propriedade antiga do `matheussilvano.github.io` existir no Search Console, use **Configurações → Mudança de endereço** apontando para `matheussilvano.tech`.

Teste os dados estruturados em https://search.google.com/test/rich-results com `https://matheussilvano.tech/`: devem aparecer `Person`, `ProfilePage`, `WebSite` e `BreadcrumbList`.

## 4. Fortalecer a pesquisa "Matheus Silvano" (fora do código)

O Google associa o site à pessoa pelos links recíprocos com os perfis listados em `sameAs`:

- **Instagram** (@matheussilvano.tech): colocar `matheussilvano.tech` como link da bio.
- **LinkedIn**: em *Informações de contato → Site*, adicionar `https://matheussilvano.tech` e atualizar o título para o mesmo posicionamento.
- **GitHub** (@matheussilvano): preencher o campo *Website* do perfil e o *homepage* do repositório.
- Usar o mesmo nome ("Matheus Silvano") e a mesma foto em todos os perfis.
- Pedir aos projetos e empresas (Mooose, Smart Pricing etc.) que linkem para o site quando citarem você.

## 5. Ao adicionar conteúdo

- **Novo projeto**: adicionar em `data/site-data.js` (`PROJECTS`). A página `/projetos/<slug>/`, o sitemap e o JSON-LD são gerados no build. Rode `npm run assets` se adicionar imagem nova (gera o `.webp`) e inclua o tamanho em `IMAGE_SIZES`.
- **Novo artigo**: adicionar em `data/articles.js`. O menu "Artigos", `/artigos/` e o sitemap aparecem sozinhos.
- Depois de publicar, solicite a indexação da URL nova no Search Console.
