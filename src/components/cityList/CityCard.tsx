import type { CityWithWeather } from '../../types/city'
import { WeatherDetails } from './WeatherDetails'

type CityCardProps = {
	city: CityWithWeather
	removing: boolean
	onRemove: (id: string) => void
}

export function CityCard({ city, removing, onRemove }: CityCardProps) {
	return (
		<li>
			<header>
				<h3>{city.name}</h3>
				<button disabled={removing} onClick={() => onRemove(city.id)}>
					{removing ? '…' : 'Удалить'}
				</button>
			</header>

			{city.weather ? (
				<WeatherDetails weather={city.weather} />
			) : (
				<p className='muted'>Погода пока не загружена</p>
			)}
		</li>
	)
}
