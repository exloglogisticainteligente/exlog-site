import { getCollection, type CollectionEntry } from 'astro:content';

export type Secao = CollectionEntry<'secoes'>;

// Deixa o endereço num formato único para comparar (barras, maiúsculas, "./" no começo)
const normalizar = (texto: string) => texto.trim().replace(/\\/g, '/').replace(/^\.?\//, '').toLowerCase();

// Todas as seções na ordem escolhida no painel (empate: ordem alfabética)
export async function carregarSecoes(): Promise<Secao[]> {
  return (await getCollection('secoes')).sort(
    (a, b) => a.data.ordem - b.data.ordem || a.data.nome.localeCompare(b.data.nome, 'pt-BR'),
  );
}

// Acha a seção de um material. O painel guarda o endereço da ficha (ex.: src/content/secoes/lean.md);
// também aceita o nome da seção, caso alguém escreva à mão.
export function acharSecao(secoes: Secao[], referencia: string): Secao | undefined {
  const ref = normalizar(referencia);
  const arquivo = ref.split('/').pop()?.replace(/\.md$/, '');
  return secoes.find(
    (s) =>
      (s.filePath && normalizar(s.filePath) === ref) ||
      s.id === arquivo ||
      s.data.nome.toLowerCase() === ref,
  );
}
