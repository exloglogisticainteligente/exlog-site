import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const conteudos = defineCollection({
  // Onde estão os artigos: todos os .md da pasta src/content/conteudos
  loader: glob({ pattern: '**/*.md', base: './src/content/conteudos' }),

  // A ficha cadastral: o que todo artigo precisa informar
  schema: z.object({
    titulo: z.string(),
    descricao: z.string(),
    tema: z.enum(['Lean', 'KPIs', 'Gestão', 'Ferramentas da qualidade']),
    formato: z.enum(['Artigo', 'Vídeo', 'Guia', 'Carrossel']),
    data: z.coerce.date(),
    capa: z.string(),
    corCapa: z.enum(['grafite', 'laranja', 'areia']).default('grafite'),
    tempoLeitura: z.number().optional(),
  }),
});

export const collections = { conteudos };