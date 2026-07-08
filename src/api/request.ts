export async function request<T>(url: string, init?: RequestInit): Promise<T> {
	let response: Response

	try {
		response = await fetch(url, init)
	} catch {
		throw new Error('Не удалось выполнить запрос')
	}

	if (!response.ok) {
		throw new Error(`Запрос завершился с кодом ${response.status}`)
	}

	const text = await response.text()

	if (!text) {
		return undefined as T
	}

	return JSON.parse(text) as T
}
