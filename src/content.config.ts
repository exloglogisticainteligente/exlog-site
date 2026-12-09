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
    tema: z.string().trim().min(1), // texto livre; os temas usados viram os filtros da página
    formato: z.enum(['Artigo', 'Vídeo', 'Guia', 'Carrossel']),
    data: z.coerce.date(),
    capa: z.string(),
    corCapa: z.enum(['grafite', 'laranja', 'areia']).default('grafite'),
    tempoLeitura: z.number().optional(),
  }),
});

// Campo vazio ("" ou null) vira "não informado"
const vazioViraNada = (valor: unknown) => (valor === '' || valor === null ? undefined : valor);

const materiais = defineCollection({
  // Cada material é uma ficha .md em src/content/materiais; o PDF fica em public/materiais
  loader: glob({ pattern: '**/*.md', base: './src/content/materiais' }),

  // A ficha cadastral de um material em PDF (os mesmos campos do painel Pages CMS)
  schema: z.object({
    titulo: z.string(),
    descricao: z.string(),
    tema: z.string().trim().min(1), // texto livre; os temas usados viram os filtros da página
    tipo: z.enum(['Guia', 'Checklist', 'Planilha', 'Modelo', 'Ebook']).default('Guia'),
    // Série e parte são opcionais; campo deixado em branco no painel conta como "sem série"
    serie: z.preprocess(vazioViraNada, z.string().optional()), // ex.: "KPIs na prática"
    parte: z.preprocess(vazioViraNada, z.number().int().positive().optional()), // 1, 2, 3...
    paginas: z.number().int().positive(),
    arquivo: z.string().regex(/^\/materiais\/.+\.pdf$/i, 'O arquivo precisa ser um PDF em /materiais/'),
    data: z.coerce.date(),
    corCapa: z.enum(['grafite', 'laranja', 'areia']).default('grafite'),
  }),
});

export const collections = { conteudos, materiais };