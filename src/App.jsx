import { useState, useEffect, useMemo, useCallback } from 'react'
import cities from './data/cities'

function getWeatherEmoji(condition) {
  if (condition.toLowerCase().includes('słone')) return '☀️'
  if (condition.toLowerCase().includes('deszcz')) return '🌧️'
  if (condition.toLowerCase().includes('pochm')) return '☁️'
}

function App() {
  const [selectedCity, setSelectedCity] = useState(null)

  const handleSelectCity = useCallback((city) => {
    setSelectedCity(city)
  }, [])

  const weatherSummary = useMemo(() => {
    if (!selectedCity) return ''
    return `${getWeatherEmoji(selectedCity.condition)} ${selectedCity.temperature}°C, ${selectedCity.condition}`
  }, [selectedCity])

  useEffect(() => {
    if (selectedCity) {
      console.log(`Wybrano miasto: ${selectedCity.name}`)
    }
  }, [selectedCity])

  if (selectedCity) {
    return (
      <div>
        <h1>
          {getWeatherEmoji(selectedCity.condition)} {selectedCity.name}
        </h1>

        <p><strong>Aktualnie:</strong> {weatherSummary}</p>
        <p>Temperatura: {selectedCity.temperature}°C</p>
        <p>Warunki: {selectedCity.condition}</p>
        <p>Wiatr: {selectedCity.wind}</p>
        <p>Zachmurzenie: {selectedCity.clouds}</p>
        <p>Opady: {selectedCity.precipitation}</p>

        <h3>Prognoza na 5 dni:</h3>
        <ul>
          {selectedCity.forecast.map((day, index) => (
            <li key={index}>
              {getWeatherEmoji(day)} {day}
            </li>
          ))}
        </ul>

        <button onClick={() => setSelectedCity(null)}>
          Powrót do listy miast
        </button>
      </div>
    )
  }

  return (
    <div>
      <h1>🌤️ Prognoza pogody</h1>

      <ul>
        {cities.map(city => (
          <li key={city.id}>
            <button onClick={() => handleSelectCity(city)}>
              {getWeatherEmoji(city.condition)} {city.name} - {city.temperature}°C - {city.condition}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
