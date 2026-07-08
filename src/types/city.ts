export type WeatherData = {
  temperature: number
  windSpeed: number
  fetchedAt: string
  isStale: boolean
  message?: string
}

export type CityWithWeather = {
  id: string
  name: string
  latitude: number
  longitude: number
  weather: WeatherData | null
}

export type CityDraft = {
  name: string
  latitude: number
  longitude: number
}
