import { CITIES_ENDPOINT } from '../constants/api'
import type { CityWithWeather } from '../types/city'
import { request } from './request'

export function fetchCities(): Promise<CityWithWeather[]> {
  return request<CityWithWeather[]>(CITIES_ENDPOINT)
}
