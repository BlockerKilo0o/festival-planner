const MONTHS = [
  'januára', 'februára', 'marca', 'apríla', 'mája', 'júna',
  'júla', 'augusta', 'septembra', 'októbra', 'novembra', 'decembra',
]

const WEEKDAYS = ['Nedeľa', 'Pondelok', 'Utorok', 'Streda', 'Štvrtok', 'Piatok', 'Sobota']

// "2027-07-15" na objekt Date bez posunu časového pásma
function parse(date) {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// Názov dňa v týždni, napr. "Štvrtok"
export function weekday(date) {
  return WEEKDAYS[parse(date).getDay()]
}

// Rozsah dátumov, napr. "15. – 17. júla 2027"
export function formatDateRange(first, last) {
  if (!first) return ''
  const a = parse(first)
  const b = parse(last ?? first)
  const end = `${b.getDate()}. ${MONTHS[b.getMonth()]} ${b.getFullYear()}`
  if (a.getTime() === b.getTime()) return end
  if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear()) {
    return `${a.getDate()}. – ${end}`
  }
  return `${a.getDate()}. ${MONTHS[a.getMonth()]} – ${end}`
}

// Posun dátumu o počet dní
export function addDays(date, count) {
  const d = parse(date)
  d.setDate(d.getDate() + count)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}
