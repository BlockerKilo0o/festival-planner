// Vytvorí id z textu, napr. "Lesná stage" -> "lesna-stage"
export function createId(text, existingIds = []) {
  const base =
    text
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'polozka'

  let id = base
  let n = 2
  while (existingIds.includes(id)) {
    id = `${base}-${n++}`
  }
  return id
}
