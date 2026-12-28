// Transforma um ApiError numa mensagem para mostrar ao utilizador
export function errorMessage(erro) {
  if (!erro) return '';
  if (erro.tipo === 'TIMEOUT') {
    return 'A API demorou demasiado a responder. Tenta outra vez.';
  }
  if (erro.tipo === 'REDE') {
    return 'Não foi possível ligar à API. Verifica a ligação à internet.';
  }
  if (erro.tipo === 'HTTP' && erro.status === 400) {
    return 'Pedido inválido. Verifica o texto da pesquisa.';
  }
  if (erro.tipo === 'HTTP' && erro.status === 429) {
    return 'Demasiados pedidos. Espera um pouco e tenta outra vez.';
  }
  return 'A API devolveu uma resposta inesperada. Tenta outra vez.';
}