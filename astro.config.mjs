// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Endereços antigos que mudaram de lugar: quem acessar o da esquerda vai para o da direita
  redirects: {
    '/materiais': '/conteudos',
    // Artigos que saíram do site
    '/conteudos/7-kpis-saude-da-operacao': '/conteudos',
    '/conteudos/diagrama-de-espaguete': '/conteudos',
  },
});
