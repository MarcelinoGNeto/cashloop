export function formatPhone(value: string) {
  const numbers = value.replace(/\D/g, "").slice(0, 11);

  if (!numbers.length) return ""; // 👈 resolve seu problema

  const part1 = numbers.slice(0, 2);
  const part2 = numbers.slice(2, 7);
  const part3 = numbers.slice(7, 11);

  if (numbers.length <= 2) return `(${part1}`;
  if (numbers.length <= 7) return `(${part1}) ${part2}`;
  return `(${part1}) ${part2}-${part3}`;
}

export function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}