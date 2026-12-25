import axios from 'axios'

const countriesUrl = 'https://studies.cs.helsinki.fi/restcountries/api/all'

const getAll = () => {
  return axios.get(countriesUrl).then((response) => response.data)
}

const getWeather = (capital, apiKey) => {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    capital
  )}&units=metric&appid=${apiKey}`
  return axios.get(url).then((response) => response.data)
}

export default { getAll, getWeather }