export function StatusMessage({ status, error, onRetry }) {
  if (status === 'loading') {
    return (
      <div className="status" role="status" aria-live="polite">
        <span className="spinner" aria-hidden="true" /> A carregar países…
      </div>
    );
  }

  if (status === 'empty') {
    return (
      <div className="status status-empty" role="status" aria-live="polite">
        🔍 Nenhum país corresponde à tua pesquisa. Tenta outra palavra ou limpa os filtros.
      </div>
    );
  }

  if (status === 'error') {
    const tipo = error?.tipo;
    let mensagem = 'Ocorreu um erro inesperado. Tenta de novo.';
    if (tipo === 'TIMEOUT') mensagem = 'O pedido demorou demasiado tempo. Verifica a ligação e tenta de novo.';
    else if (tipo === 'REDE') mensagem = 'Não foi possível ligar ao servidor. Verifica a ligação à Internet.';
    else if (tipo === 'HTTP') mensagem = `O servidor respondeu com erro (${error.status}). Tenta de novo.`;
    else if (tipo === 'JSON_INVALIDO') mensagem = 'A resposta do servidor não era válida. Tenta de novo.';

    return (
      <div className="status status-error" role="alert" aria-live="assertive">
        <p>⚠️ {mensagem}</p>
        <button type="button" onClick={onRetry}>
          Tentar de novo
        </button>
      </div>
    );
  }

  return null;
}