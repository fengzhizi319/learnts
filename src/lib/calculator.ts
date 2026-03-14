export type NumericPair = readonly [number, number]

export function add([first, second]: NumericPair): number {
  return first + second
}

export function multiply([first, second]: NumericPair): number {
  return first * second
}

