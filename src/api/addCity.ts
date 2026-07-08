import { CITIES_ENDPOINT } from '../constants/api'
import type { CityDraft, CityWithWeather } from '../types/city'
import { request } from './request'

export function addCity(city: CityDraft): Promise<CityWithWeather> {
  return request<CityWithWeather>(CITIES_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(city),
  })
}
