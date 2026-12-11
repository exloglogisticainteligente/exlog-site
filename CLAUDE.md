# EXLOG | Logística Inteligente — site

## O projeto
Site da EXLOG, marca de conteúdo educativo de logística do Ricardo Rodrigues (Analista de Logística).
Objetivos: oferecer materiais gratuitos
em PDF (abrir ou baixar, sem pedir e-mail) organizados em seções, minigames de cálculo logístico, capturar e-mails para a lista do ebook, vender o "Ebook Logística" (em desenvolvimento) e apresentar a consultoria do Ricardo
(mapeamento de processos, gestão e indicadores).
Público: analistas, líderes, supervisores, coordenadores, gerentes de logística e estudantes.

## Regra de ouro: custo zero
Nenhuma ferramenta com mensalidade. Antes de adotar qualquer serviço novo, confirmar que o plano gratuito
permite uso comercial.

## Stack
- Astro 7 (site estático), TypeScript no frontmatter e nos scripts
- Hospedagem: Cloudflare Workers (static assets), configurado em wrangler.jsonc, com deploy a cada git push
- E-mails: Brevo (plano grátis). Script em src/scripts/brevo.ts; formulários com o atributo data-brevo
  e o campo name="EMAIL". Listas: ebook (data-brevo vazio) e consultoria (NOME, EMPRESA, EMAIL, TELEFONE, MENSAGEM).
- Visitas e cliques: Umami (plano grátis, sem cookies; painel em cloud.umami.is). Script no head do Layout;
  cliques contados por src/scripts/analise.ts com data-evento="Nome" e detalhes em data-evento-*
- Windows + PowerShell. Repositório: github.com/exloglogisticainteligente/exlog-site

## Estrutura
- src/layouts/Layout.astro: moldura de todas as páginas (head, fontes, Header, Footer, scripts do Brevo e do Umami)
- src/components/: Header (menu com item ativo e menu compacto no celular), Footer, TopoPagina,
  CapaEbook, CartaoMaterial (PDF com abrir/baixar), Laboratorio (minigames de cálculo logístico)
- src/pages/: index, conteudos/index, ebook, consultoria, obrigado, 404
- O site NÃO tem artigos: o conteúdo são os materiais em PDF. Fichas (schemas) em src/content.config.ts
- src/styles/global.css: variáveis de cor e fonte e as classes compartilhadas
- src/content/materiais/*.md: fichas dos materiais em PDF (secao, série, parte, páginas, arquivo); o PDF fica em
  public/materiais. Cadastro pelo painel Pages CMS (app.pagescms.org), configurado em .pages.yml.
  /materiais e os endereços dos artigos antigos redirecionam para /conteudos (astro.config.mjs)
- src/content/secoes/*.md: seções criadas pelo Ricardo no painel (nome, descrição livre, ordem, cor). Na página
  Conteúdos cada seção vira um "álbum" em grade (PDFs empilhados atrás que abrem em leque no hover); filtros por
  seção abrem a coleção (endereço #id-da-secao). O Laboratório (minigames) fica numa faixa simples no fim da página.
  O material guarda o endereço da ficha da seção (ex.: src/content/secoes/lean.md); src/lib/secoes.ts faz a ligação.
  PDF com seção inexistente vai para o álbum "Outros materiais"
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
