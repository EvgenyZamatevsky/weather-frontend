export function formatTemperature(value: number): string {
  return `${Math.round(value)}°C`
}

export function formatWindSpeed(value: number): string {
  return `${value.toFixed(1)} м/с`
}

export function formatFetchedAt(isoDate: string): string {
  return new Date(isoDate).toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}
