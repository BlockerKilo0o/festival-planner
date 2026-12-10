// Slovenské tvary podľa počtu, napr. 1 deň, 3 dni, 5 dní
export function plural(count, one, few, many) {
  if (count === 1) return one
  if (count >= 2 && count <= 4) return few
  return many
}
