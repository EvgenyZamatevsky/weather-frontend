import { CITIES_ENDPOINT } from '../constants/api'
import { request } from './request'

export function removeCity(id: string): Promise<void> {
  return request<void>(`${CITIES_ENDPOINT}/${id}`, {
    method: 'DELETE',
  })
}
