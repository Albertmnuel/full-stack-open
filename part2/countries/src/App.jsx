import { useEffect, useState } from 'react'
import CountryDetail from './components/CountryDetail'
import countryService from './services/countries'

const App = () => {
  const [countries, setCountries] = useState([])
  const [query, setQuery] = useState('')
  const [selectedCountry, setSelectedCountry] = useState(null)

  useEffect(() => {
    countryService.getAll().then((data) => {
      setCountries(data)
    })
  }, [])

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    setSelectedCountry(null)
  }

  const normalizedQuery = query.trim().toLowerCase()
  const matches = normalizedQuery
    ? countries.filter((country) =>
        country.name.common.toLowerCase().includes(normalizedQuery)
      )
    : []

  const exactMatch =
    matches.length === 1
      ? matches[0]
      : matches.find(
          (country) => country.name.common.toLowerCase() === normalizedQuery
        )

  const renderResults = () => {
    if (!normalizedQuery) return null

    if (selectedCountry) {
      return <CountryDetail country={selectedCountry} />
    }

    if (matches.length > 10) {
      return <p>Too many matches, specify another filter</p>
    }

    if (exactMatch) {
      return <CountryDetail country={exactMatch} />
    }

    return (
      <div>
        {matches.map((country) => (
          <div key={country.cca3 || country.name.common}>
            {country.name.common}{' '}
            <button type="button" onClick={() => setSelectedCountry(country)}>
              show
            </button>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div>
      <div>
        find countries <input value={query} onChange={handleQueryChange} />
      </div>
      {renderResults()}
    </div>
  )
}

export default App