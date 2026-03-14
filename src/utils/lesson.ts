export function printSection(title: string): void {
  console.log(`\n=== ${title} ===`)
}

export function printResult(label: string, value: unknown): void {
  console.log(`${label}:`, value)
}

