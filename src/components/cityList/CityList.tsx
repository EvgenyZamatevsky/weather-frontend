import type { CityWithWeather } from '../../types/city'
import { CityCard } from './CityCard'
import { EmptyCityList } from './EmptyCityList'

type CityListProps = {
	cities: CityWithWeather[]
	busyId: string | null
	onRemove: (id: string) => void
}

export function CityList({ cities, busyId, onRemove }: CityListProps) {
	if (cities.length === 0) {
		return <EmptyCityList />
	}

	return (
		<ul>
			{cities.map(city => (
				<CityCard
					key={city.id}
					city={city}
					removing={busyId === city.id}
					onRemove={onRemove}
				/>
			))}
		</ul>
	)
}
