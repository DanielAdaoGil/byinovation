# BY INOVATION — Website

Website institucional da **BY INOVATION**, agência criativa de branding, websites,
audiovisual, fotografia, marketing digital e livestreaming.

> **Inovando ideias, eternizando momentos.**

## Stack

- [Vite](https://vite.dev/) 8
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/) 5.9
- [Tailwind CSS](https://tailwindcss.com/) 4
- [lucide-react](https://lucide.dev/) para ícones

Não existe backend. O formulário de contacto abre o WhatsApp com a mensagem já
preenchida.

## Começar

```bash
npm install
npm run dev
```

O site fica disponível em `http://localhost:5173`.

### Scripts

```bash
npm run dev        # servidor de desenvolvimento
npm run build      # typecheck + build de produção (dist/)
npm run preview    # pré-visualização do build
npm run typecheck  # verificação de tipos
```

## Estrutura

```text
public/
  brand/            logótipo / poster da marca
  galeria/          (criar) fotos dos projetos — ver abaixo
  favicon.svg
src/
  components/       secções e componentes de UI
  data/             conteúdo editável (contactos, serviços, galeria, etc.)
  hooks/            hooks de scroll, animação e contagem
  lib/              utilitários
  App.tsx           composição da página
  index.css         tema, animações e estilos base
```

## Personalizar conteúdo

Todo o conteúdo principal está em `src/data/`:

| Ficheiro | O que editar |
| --- | --- |
| `site.ts` | Nome, tagline, email, telefone, WhatsApp, localização, redes sociais e navegação |
| `services.ts` | Os seis serviços, descrições, tags e ícones |
| `gallery.ts` | Projetos da galeria, categorias, cliente, ano e imagem |
| `stats.ts` | Números apresentados na secção vermelha |
| `testimonials.ts` | Depoimentos de clientes |
| `process.ts` | Etapas do processo de trabalho |

### Contactos e redes sociais

Edite `src/data/site.ts`:

- `email`, `phone` e `whatsapp` — usados no formulário, rodapé e botão flutuante.
- `socials` — **substitua os links genéricos pelos perfis reais** da BY INOVATION.
- `location`, `availability` e `responseTime` — textos de apoio.

### Galeria

As imagens atuais são fotografias temporárias do Unsplash para demonstração.

1. Crie a pasta `public/galeria/`.
2. Coloque lá as fotografias (JPG ou WebP, idealmente com 1600 px de largura).
3. Em `src/data/gallery.ts`, altere o campo `image` de cada projeto, por exemplo:

```ts
image: "/galeria/projeto-1.jpg",
```

4. Atualize também `title`, `category`, `client` e `year`.

Categorias disponíveis: `Branding`, `Websites`, `Audiovisual`, `Fotografia`,
`Eventos` e `Marketing`. Para acrescentar uma categoria, edite o array
`galleryCategories` no mesmo ficheiro.

### Logótipo

O ficheiro `public/brand/by-inovation-slogan.png` é usado na secção “Sobre”.
Para trocar, substitua o ficheiro mantendo o mesmo nome — ou atualize o caminho
em `src/components/About.tsx`.

O logótipo do cabeçalho é tipográfico (componente `Logo.tsx`), o que mantém a
navegação nítida em qualquer tamanho de ecrã.

### Estatísticas e depoimentos

`src/data/stats.ts` e `src/data/testimonials.ts` contêm **valores e textos
ilustrativos**. Substitua-os por dados reais antes de publicar. Se não houver
depoimentos para mostrar, remova a secção `Testimonials` de `src/App.tsx`.

## Identidade visual

- Vermelho: `#FF0000`
- Branco: `#FFFFFF`
- Preto: `#141414`

Os tokens estão definidos em `src/index.css` (`@theme`):

```css
--color-brand: #ff0000;
--color-ink: #141414;
--color-paper: #ffffff;
```

Tipografia: **Space Grotesk** (títulos) e **Inter** (texto), carregadas via
Google Fonts em `index.html`.

## Formulário de contacto

O formulário valida nome, email, serviço e mensagem. Ao submeter, abre
`https://wa.me/...` com uma mensagem formatada. Não são enviados dados para
nenhum servidor.

Para mudar o número de destino, edite `site.whatsapp` em `src/data/site.ts`.

## Antes de publicar

- [ ] Substituir as imagens de demonstração da galeria pelas fotos reais.
- [ ] Substituir estatísticas e depoimentos ilustrativos.
- [ ] Atualizar os links das redes sociais.
- [ ] Confirmar email, telefone e WhatsApp.
- [ ] Atualizar o domínio em `index.html` (`canonical`, `og:url`, `og:image` e
      JSON-LD).
- [ ] Substituir as imagens Open Graph por uma imagem final da marca.
- [ ] Rever textos e ortografia.

## Deploy

O projeto gera ficheiros estáticos em `dist/`:

```bash
npm run build
```

Pode ser publicado em Vercel, Netlify, Cloudflare Pages, GitHub Pages ou
qualquer hosting estático. Para SPA, não é necessária uma regra de rewrite
especial — o site tem uma única página.

## Acessibilidade e desempenho

- Layout responsivo testado a 390 px, 768 px e 1440 px.
- Navegação por teclado, skip link, `aria-*` nos controlos e lightbox nativo
  `<dialog>`.
- Imagens com `loading="lazy"` e fallback visual caso uma imagem falhe.
- `prefers-reduced-motion` desativa animações.
- Sem dependências de UI pesadas; ícones são SVG.
