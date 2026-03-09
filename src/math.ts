export function add(a: number, b: number): number {
  return a + b;
}

export function sum(numbers: number[]): number {
  const total = numbers.reduce((acc, n) => acc + n, 0);
  return total;
}
