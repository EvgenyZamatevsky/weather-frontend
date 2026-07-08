import { useMemo, useState, type SubmitEvent } from 'react'
import { AVAILABLE_CITIES } from '../../constants/availableCities'
import type { CityDraft, CityWithWeather } from '../../types/city'

type CityPickerProps = {
	cities: CityWithWeather[]
	onAdd: (city: CityDraft) => Promise<void>
}

export function CityPicker({ cities, onAdd }: CityPickerProps) {
	const [selectedName, setSelectedName] = useState('')
	const [submitting, setSubmitting] = useState(false)

	const options = useMemo(() => {
		const taken = new Set(cities.map(city => city.name))
		return AVAILABLE_CITIES.filter(city => !taken.has(city.name))
	}, [cities])

	const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault()

		const picked = options.find(city => city.name === selectedName)
		if (!picked) {
			return
		}

		setSubmitting(true)

		try {
			await onAdd(picked)
			setSelectedName('')
		} finally {
			setSubmitting(false)
		}
	}

	return (
		<form onSubmit={handleSubmit}>
			<label htmlFor='city-select'>Город: </label>
			<select
				id='city-select'
				value={selectedName}
				onChange={event => setSelectedName(event.target.value)}
				disabled={options.length === 0 || submitting}
			>
				<option value=''>—</option>
				{options.map(city => (
					<option key={city.name} value={city.name}>
						{city.name}
					</option>
				))}
			</select>{' '}
			<button type='submit' disabled={!selectedName || submitting}>
				{submitting ? '…' : 'Добавить'}
			</button>
		</form>
	)
}
