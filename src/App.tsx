import { ServiceAlert } from './components/alerts/ServiceAlert'
import { CityList } from './components/cityList/CityList'
import { CityPicker } from './components/cityPicker/CityPicker'
import { AppHeader } from './components/layout/AppHeader'
import { useCities } from './hooks/useCities'

function App() {
	const { cities, loading, error, busyId, addCity, removeCity } = useCities()

	return (
		<>
			<AppHeader />

			{error && <ServiceAlert message={error} />}

			<CityPicker cities={cities} onAdd={addCity} />

			{loading ? (
				<p className='muted'>Загрузка…</p>
			) : (
				<CityList cities={cities} busyId={busyId} onRemove={removeCity} />
			)}
		</>
	)
}

export default App
