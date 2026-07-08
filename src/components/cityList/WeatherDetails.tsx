import type { WeatherData } from '../../types/city'
import {
	formatFetchedAt,
	formatTemperature,
	formatWindSpeed,
} from '../../utils/formatters'
import { StaleLabel } from './StaleLabel'

type WeatherDetailsProps = {
	weather: WeatherData
}

export function WeatherDetails({ weather }: WeatherDetailsProps) {
	return (
		<>
			<p>
				{formatTemperature(weather.temperature)}
				{weather.isStale && <StaleLabel />}
			</p>
			{weather.isStale && weather.message && (
				<p className='stale'>{weather.message}</p>
			)}
			<p className='muted'>Ветер: {formatWindSpeed(weather.windSpeed)}</p>
			<p className='muted'>Обновлено: {formatFetchedAt(weather.fetchedAt)}</p>
		</>
	)
}
