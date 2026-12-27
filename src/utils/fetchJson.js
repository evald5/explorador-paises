// Faz um pedido GET e devolve o JSON.
// - Cancela o pedido se passar o tempo limite (timeout).
// - Deixa quem chama cancelá-lo (com um AbortController).
// - Verifica response.ok antes de ler o JSON.
// Se algo correr mal, lança um ApiError com um "tipo":
//   'TIMEOUT'       o pedido demorou demasiado
//   'CANCELADO'     o pedido foi cancelado por quem o fez (não é um erro a mostrar)
//   'REDE'          sem ligação (ou outro erro de rede)
//   'HTTP'          a API respondeu com erro (o número está em status)
//   'JSON_INVALIDO' a resposta não era JSON

export class ApiError extends Error {
  constructor(tipo, status = null) {
    super(tipo);
    this.name = 'ApiError';
    this.tipo = tipo;
    this.status = status;
  }
}

export async function fetchJson(url, { signal, timeout = 8000 } = {}) {
  const controller = new AbortController();
  let passouOTempo = false;

  // se quem chamou cancelar, cancelamos também este pedido
  const aoCancelar = () => controller.abort();
  if (signal) {
    if (signal.aborted) throw new ApiError('CANCELADO');
    signal.addEventListener('abort', aoCancelar);
  }

  // se passar o tempo, marcamos e cancelamos
  const temporizador = setTimeout(() => {
    passouOTempo = true;
    controller.abort();
  }, timeout);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });

    // primeiro verifica se correu bem; o corpo de um erro nunca é lido
    if (!response.ok) {
      throw new ApiError('HTTP', response.status);
    }

    try {
      return await response.json();
    } catch (erro) {
      if (erro.name === 'AbortError') throw erro; // tratado mais abaixo
      throw new ApiError('JSON_INVALIDO');
    }
  } catch (erro) {
    if (erro instanceof ApiError) throw erro;
    if (erro.name === 'AbortError') {
      // foi o tempo que acabou, ou foi quem chamou que cancelou?
      throw new ApiError(passouOTempo ? 'TIMEOUT' : 'CANCELADO');
    }
    throw new ApiError('REDE');
  } finally {
    clearTimeout(temporizador);
    if (signal) signal.removeEventListener('abort', aoCancelar);
  }
}