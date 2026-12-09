// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Endereços antigos que mudaram de lugar: quem acessar o da esquerda vai para o da direita
  redirects: {
    '/materiais': '/conteudos',
  },
});
