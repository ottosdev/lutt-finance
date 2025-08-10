export function formatMoney(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function maskMoney(value: string) {
  const numericValue = value.replace(/\D/g, '');
  const amount = Number(numericValue) / 100;
  return formatMoney(amount);
}