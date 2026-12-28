export function formatText(valor, fallback = '—') {
  if (valor === null || valor === undefined || valor === '') return fallback;
  return String(valor);
}

export function formatNumber(valor, fallback = '—') {
  if (valor === null || valor === undefined || Number.isNaN(Number(valor))) return fallback;
  return Number(valor).toLocaleString('pt-PT');
}

export function formatDate(valor, fallback = '—') {
  if (!valor) return fallback;
  const d = new Date(valor);
  if (Number.isNaN(d.getTime())) return fallback;
  return new Intl.DateTimeFormat('pt-PT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export function formatBoolean(valor) {
  return valor ? 'Sim' : 'Não';
}