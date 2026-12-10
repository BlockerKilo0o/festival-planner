// Čas "HH:MM" na minúty, časy po polnoci patria ešte k danému dňu
export function toMinutes(time) {
  const [h, m] = time.split(':').map(Number)
  return (h < 12 ? h + 24 : h) * 60 + m
}
