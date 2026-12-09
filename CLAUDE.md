# EXLOG | Logística Inteligente — site

## O projeto
Site da EXLOG, marca de conteúdo educativo de logística do Ricardo Rodrigues (Analista de Logística).
Objetivos: publicar conteúdos (Lean, KPIs, gestão, ferramentas da qualidade), oferecer materiais gratuitos
em PDF (abrir ou baixar, sem pedir e-mail), capturar e-mails para a lista do ebook, vender o "Ebook Logística" (em desenvolvimento) e apresentar a consultoria do Ricardo
(mapeamento de processos, gestão e indicadores).
Público: analistas, líderes, supervisores, coordenadores, gerentes de logística e estudantes.

## Regra de ouro: custo zero
Nenhuma ferramenta com mensalidade. Antes de adotar qualquer serviço novo, confirmar que o plano gratuito
permite uso comercial.

## Stack
- Astro 7 (site estático), TypeScript no frontmatter e nos scripts
- Hospedagem: Cloudflare Workers (static assets), configurado em wrangler.jsonc, com deploy a cada git push
- E-mails: Brevo (plano grátis). Script em src/scripts/brevo.ts; formulários com o atributo data-brevo
  e o campo name="EMAIL". Contato da consultoria por mailto.
- Windows + PowerShell. Repositório: github.com/exloglogisticainteligente/exlog-site

## Estrutura
- src/layouts/Layout.astro: moldura de todas as páginas (head, fontes, Header, Footer, script do Brevo)
- src/components/: Header (menu com item ativo e menu compacto no celular), Footer, TopoPagina,
  CapaEbook, CartaoConteudo (artigo), CartaoMaterial (PDF com abrir/baixar)
- src/pages/: index, conteudos/index, conteudos/[id], ebook, consultoria, obrigado, 404
- src/content/conteudos/*.md: artigos em Markdown; a ficha (schema) fica em src/content.config.ts
- src/styles/global.css: variáveis de cor e fonte e as classes compartilhadas
- src/content/materiais/*.md: fichas dos materiais em PDF (tema, série, parte, páginas, arquivo); o PDF fica em
  public/materiais. Aparecem na página Conteúdos junto com os artigos (não existe mais página Materiais;
  /materiais redireciona para /conteudos em astro.config.mjs). Cadastro pelo painel Pages CMS
  (app.pagescms.org), configurado em .pages.yml
- src/content/temas/*.md: temas salvos (campo nome); o tema é texto livre e o painel sugere os desta lista.
  Os filtros da página Conteúdos são gerados a partir dos temas usados
- public/img (logo, selo, foto) e public/materiais (PDFs para abrir ou baixar)

## Identidade visual
- Cores: laranja #FE6124 (destaques e botões), laranja-texto #B8410F (texto pequeno), grafite #272727,
  cinza #4A4A4A, off-white #F4F2ED (fundo), areia #E4E2DD, borda #DDD9D1. Usar sempre as variáveis do global.css.
- Fontes: Montserrat (títulos), Inter (textos), JetBrains Mono (sobretítulos e etiquetas)
- Estilo claro, linguagem direta e prática, números grandes em laranja, casos de antes e depois

## Padrões de código
- Dados em listas no frontmatter + map no HTML; reaproveitar componentes antes de criar novos
- Estilos de página no <style> do próprio arquivo; o que se repete vai para o global.css
- Nomes de arquivos de página em minúsculas, sem acento, com hífen
- Datas exibidas com timeZone: 'UTC'
- Acessibilidade: label em todo campo, alt nas imagens, aria-label em botões só com ícone
- Sempre rodar npm run build antes de commitar; commits em português, curtos e descritivos

## Como trabalhar comigo (o Ricardo está aprendendo a programar)
- Antes de alterar, explique em poucas linhas O QUE vai fazer e POR QUÊ, com analogias de logística quando ajudar
- Depois de alterar, mostre os arquivos mudados e explique as partes novas do código
- Use português do Brasil
- Peça confirmação antes de: apagar arquivos, instalar pacotes novos ou mudar a estrutura de pastas
- Nunca coloque senhas ou chaves no código
- Quando precisar de algo que só eu posso fornecer (contas, acessos, textos, arquivos), pare e peça
