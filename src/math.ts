export function add(a: number, b: number): number {
  return a + b;
}

export function sum(numbers: number[]): number {
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  return total;
}
