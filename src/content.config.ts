import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Campo vazio ("" ou null) vira "não informado"
const vazioViraNada = (valor: unknown) => (valor === '' || valor === null ? undefined : valor);

// Seções da página Conteúdos: cada uma vira uma "folha" da pilha. Criadas e editadas no painel.
const secoes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/secoes' }),
  schema: z.object({
    nome: z.string().trim().min(1),
    descricao: z.preprocess(vazioViraNada, z.string().default('')), // texto livre
    ordem: z.preprocess(vazioViraNada, z.number().default(99)), // 1 aparece primeiro
    cor: z.preprocess(vazioViraNada, z.enum(['grafite', 'laranja', 'areia']).default('areia')),
  }),
});

const materiais = defineCollection({
  // Cada material é uma ficha .md em src/content/materiais; o PDF fica em public/materiais
  loader: glob({ pattern: '**/*.md', base: './src/content/materiais' }),

  // A ficha cadastral de um material em PDF (os mesmos campos do painel Pages CMS)
  schema: z.object({
    titulo: z.string(),
    descricao: z.string(),
    // Endereço da ficha da seção, ex.: src/content/secoes/lean.md (o painel preenche sozinho)
    secao: z.string().trim().min(1),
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

export const collections = { secoes, materiais };
