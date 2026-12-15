# Vitrine da Vez – Vitrine Estática Multi-Lojas

Página estática responsiva para apresentação de produtos e ofertas com tags de origem e links diretos para lojas como **Amazon**, **Shopee**, **Shein**, **Mercado Livre** e **AliExpress**, construída com HTML, CSS e JavaScript puro (sem dependências nem etapa de build).

## Estrutura do projeto

```text
.
├── index.html          # Estrutura da página e modal de detalhes
├── styles.css          # Layout responsivo, tags de loja e estilos da vitrine
├── app.js              # Busca, filtros por categoria/fonte, ordenação e links
├── data/
│   └── products.js     # Configurações da vitrine, tag de afiliado e catálogo
└── assets/
    ├── favicon.svg     # Ícone do site
    └── images/         # Ilustrações SVG dos produtos de exemplo
```

## Como visualizar localmente

1. **Abrindo direto no navegador:** dê um duplo clique em `index.html` (funciona via `file://` sem precisar de servidor).
2. **Ou usando um servidor local:**
   ```bash
   python3 -m http.server 8080
   ```
   Depois acesse `http://localhost:8080`.

## Como personalizar produtos e fontes

Edite o arquivo `data/products.js`:

1. **Tag de Associado Amazon (opcional):**
   Em `window.STORE_CONFIG`, preencha `affiliateTag` com seu ID (ex.: `"seutag-20"`). Links que apontarem para `amazon.com.br` receberão `?tag=seutag-20` automaticamente.
2. **Nome e textos da vitrine:**
   Ajuste `storeName`, `tagline`, `heroTitle`, `heroSubtitle` e `showAffiliateNotice`.
3. **Produtos e tags de fonte:**
   No array `window.PRODUCTS_CATALOG`, altere ou adicione itens com:
   - `title`, `category`, `shortDescription`, `highlights`
   - `source`: loja de origem (ex.: `"Amazon"`, `"Shopee"`, `"Shein"`, `"Mercado Livre"`, `"AliExpress"` — caso não seja informado, o site tenta identificar pelo domínio da URL)
   - `price` e `oldPrice` (o percentual de desconto é calculado automaticamente)
   - `featured` (`true` / `false`)
   - `image`: caminho local em `assets/images/` ou URL de imagem
   - `url`: URL direta do produto na loja de origem (também aceita `amazonUrl` por compatibilidade)

## Publicação (Deploy)

Como é um projeto 100% estático, basta enviar os arquivos da raiz (`index.html`, `styles.css`, `app.js`, `data/`, `assets/`) para qualquer hospedagem estática, como **GitHub Pages**, **Netlify**, **Vercel** ou **Cloudflare Pages**.
# vitrinedavez.github.io
