# Viagens Intensas

Site institucional · pacotes de viagem + aluguer de viaturas.

## Stack

- HTML, CSS e JS vanilla. Sem build step.
- Fontes via Google Fonts (Fraunces, Manrope, JetBrains Mono).
- Imagens via Unsplash CDN (substituir pelas imagens reais).

## Estrutura

```
viagensintensas/
├── index.html       # Estrutura e conteúdo
├── styles.css       # Design system (variáveis CSS, layout, animações)
├── app.js           # Interactividade (header, tabs, reveal, search)
└── README.md
```

## Correr localmente

```bash
cd viagensintensas
python3 -m http.server 8080
# abrir http://localhost:8080
```

Alternativa Node:
```bash
npx serve .
```

## Personalizar

**Cores e tipografia** — `styles.css`, bloco `:root`. Variáveis de cor (`--gold`, `--coral`, `--bg-base`) e fontes definidas todas no topo.

**Pacotes** — `index.html`, secção `.pacotes-list`. Cada `<article class="pacote">` é um pacote. Substituir `src` da imagem, título, tags, descrição, preço.

**Frota** — secção `.frota-grid`. Sete `<article class="car-card">`. Cada uma tem `car-class`, `car-name`, silhueta SVG inline (substituir por foto real), specs e preço.

**Destinos** — secção `.destinos-grid`. Layout asimétrico controlado pelo CSS via `:nth-child`.

**Identidade visual** — Logo textual `<span class="logo-mark">VI</span>`. Substituir por SVG real em `index.html` (header e footer).

## Próximos passos

1. Substituir as imagens placeholder do Unsplash por fotos próprias (ou licenciar Unsplash+).
2. Ligar o formulário de pesquisa a um backend real (Pipedrive, Sheets, custom API).
3. Ligar o formulário de newsletter (Mailchimp, Brevo).
4. Adicionar páginas individuais por pacote e por viatura.
5. Tratar do SEO técnico (sitemap, robots, Open Graph).
6. Tratar do RGPD (banner de cookies, política de privacidade).
7. Iniciar o processo de licenciamento RNAVT junto do Turismo de Portugal antes de comercializar pacotes.

## Notas legais

Os pacotes e preços apresentados são exemplos de marcação. Antes de publicar comercialmente: licença RNAVT, contratos com operadores e seguros obrigatórios.
