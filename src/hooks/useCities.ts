import { useCallback, useEffect, useState } from 'react'
import { addCity } from '../api/addCity'
import { fetchCities } from '../api/fetchCities'
import { removeCity } from '../api/removeCity'
import type { CityDraft, CityWithWeather } from '../types/city'

export function useCities() {
	const [cities, setCities] = useState<CityWithWeather[]>([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)
	const [busyId, setBusyId] = useState<string | null>(null)

	const reload = useCallback(async () => {
		setError(null)
		setLoading(true)

		try {
			const data = await fetchCities()
			setCities(data)
		} catch {
			setError('Не удалось загрузить список городов')
		} finally {
			setLoading(false)
		}
	}, [])

	useEffect(() => {
		let cancelled = false

		fetchCities()
			.then(data => {
				if (!cancelled) {
					setCities(data)
				}
			})
			.catch(() => {
				if (!cancelled) {
					setError('Не удалось загрузить список городов')
				}
			})
			.finally(() => {
				if (!cancelled) {
					setLoading(false)
				}
			})

		return () => {
			cancelled = true
		}
	}, [])

	const handleAdd = async (draft: CityDraft) => {
		setError(null)

		try {
			const created = await addCity(draft)
			setCities(prev => [...prev, created])
		} catch {
			setError('Не удалось добавить город')
		}
	}

	const handleRemove = async (id: string) => {
		setError(null)
		setBusyId(id)

		try {
			await removeCity(id)
			setCities(prev => prev.filter(city => city.id !== id))
		} catch {
			setError('Не удалось удалить город')
		} finally {
			setBusyId(null)
		}
	}

	return {
		cities,
		loading,
		error,
		busyId,
		reload,
		addCity: handleAdd,
		removeCity: handleRemove,
	}
}
