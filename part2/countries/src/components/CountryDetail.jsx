import { useEffect, useState } from 'react'
import countryService from '../services/countries'

const CountryDetail = ({ country }) => {
  const [weather, setWeather] = useState(null)

  const capital = country.capital?.[0]
  const languages = country.languages ? Object.values(country.languages) : []
  const flagUrl = country.flags?.png || country.flags?.svg
  const apiKey = import.meta.env.VITE_WEATHER_KEY

  useEffect(() => {
    if (!capital || !apiKey) {
      setWeather(null)
      return
    }

    let ignore = false
    countryService
      .getWeather(capital, apiKey)
      .then((data) => {
        if (!ignore) setWeather(data)
      })
      .catch(() => {
        if (!ignore) setWeather(null)
      })

    return () => {
      ignore = true
    }
  }, [capital, apiKey])

  return (
    <div>
      <h2>{country.name.common}</h2>
      <div>Capital {capital || 'N/A'}</div>
      <div>Area {country.area}</div>

      <h3>Languages</h3>
      <ul>
        {languages.map((lang) => (
          <li key={lang}>{lang}</li>
        ))}
      </ul>

      {flagUrl && (
        <img
          src={flagUrl}
          alt={country.flags?.alt || `Flag of ${country.name.common}`}
          width="180"
        />
      )}

      {capital && (
        <div>
          <h3>Weather in {capital}</h3>
          {weather ? (
            <div>
              <div>Temperature {weather.main.temp} Celsius</div>
              {weather.weather?.[0]?.icon && (
                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description || 'Weather icon'}
                />
              )}
              <div>Wind {weather.wind.speed} m/s</div>
            </div>
          ) : (
            <p>
              {apiKey
                ? 'Loading weather...'
                : 'Set VITE_WEATHER_KEY to view weather data.'}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default CountryDetail