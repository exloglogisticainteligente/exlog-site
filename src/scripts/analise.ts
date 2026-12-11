// Contador de cliques do site, enviado ao Umami (painel em cloud.umami.is).
//
// Como marcar um botão ou link para ser contado, direto no HTML:
//   data-evento="Baixar PDF"                → nome do evento (até 50 letras)
//   data-evento-material="8 Desperdícios"   → detalhes extras (data-evento-<qualquer-nome>)
//
// Não usamos o data-umami-event do próprio Umami de propósito: ele segura o clique em links
// para registrar antes de sair da página, e isso faria o botão "Baixar" abrir o PDF em vez de baixar.
// Aqui o registro sai em paralelo, sem atrapalhar o clique.

type Detalhes = Record<string, string>;
declare global {
  interface Window {
    umami?: { track: (evento: string, detalhes?: Detalhes) => Promise<unknown> | void };
  }
}

// Registra um evento. Devolve uma promessa que termina em no máximo 800 ms,
// para quem precisa esperar o registro antes de mudar de página (formulários).
export const registrar = (evento: string, detalhes: Detalhes = {}): Promise<void> => {
  try {
    const envio = window.umami?.track(evento.slice(0, 50), detalhes);
    return Promise.race([Promise.resolve(envio).then(() => undefined), new Promise<void>((r) => setTimeout(r, 800))]).catch(() => undefined);
  } catch {
    // Bloqueador de anúncios ou Umami fora do ar: o site segue funcionando normalmente
    return Promise.resolve();
  }
};

// Lê os data-evento-* de um elemento: data-evento-material="X" vira { material: "X" }
const lerDetalhes = (el: HTMLElement): Detalhes => {
  const detalhes: Detalhes = {};
  for (const [chave, valor] of Object.entries(el.dataset)) {
    if (chave.startsWith('evento') && chave !== 'evento' && valor) {
      const nome = chave.slice('evento'.length);
      detalhes[nome.charAt(0).toLowerCase() + nome.slice(1)] = valor;
    }
  }
  return detalhes;
};

// Um único "fiscal" na página inteira: todo clique em algo marcado com data-evento é contado
document.addEventListener(
  'click',
  (e) => {
    const alvo = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-evento]');
    if (alvo?.dataset.evento) registrar(alvo.dataset.evento, lerDetalhes(alvo));
  },
  { capture: true },
);
