const express = require('express')
const cors = require('cors')
const morgan = require('morgan')

const app = express()

app.use(cors())
app.use(express.static('dist'))
app.use(express.json())

morgan.token('body', (req) => {
  return req.method === 'POST' ? JSON.stringify(req.body) : ''
})

app.use(
  morgan(':method :url :status :res[content-length] - :response-time ms :body')
)

let persons = [
  { id: '1', name: 'Arto Hellas', number: '040-123456' },
  { id: '2', name: 'Ada Lovelace', number: '39-44-5323523' },
  { id: '3', name: 'Dan Abramov', number: '12-43-234345' },
  { id: '4', name: 'Mary Poppendieck', number: '39-23-6423122' }
]

const generateId = () => String(Math.floor(Math.random() * 1_000_000))

// 3.1: Get all phonebook entries
app.get('/api/persons', (request, response) => {
  response.json(persons)
})

// 3.2: Info endpoint
app.get('/info', (request, response) => {
  const timestamp = new Date().toString()
  response.send(
    `<p>Phonebook has info for ${persons.length} people</p><p>${timestamp}</p>`
  )
})

// 3.5: Get single entry by ID
app.get('/api/persons/:id', (request, response) => {
  const person = persons.find(p => p.id === request.params.id)
  if (!person) {
    return response.status(404).json({ error: 'person not found' })
  }
  response.json(person)
})

// 3.4: Delete entry by ID
app.delete('/api/persons/:id', (request, response) => {
  const exists = persons.some(p => p.id === request.params.id)
  if (!exists) {
    return response.status(404).json({ error: 'person not found' })
  }
  persons = persons.filter(p => p.id !== request.params.id)
  response.status(204).end()
})

// 3.3 & 3.6: Add entry with missing-field and duplicate-name checks
app.post('/api/persons', (request, response) => {
  const { name, number } = request.body

  if (!name || !number) {
    return response.status(400).json({ error: 'name and number are required' })
  }

  const normalizedName = name.trim().toLowerCase()
  const isDuplicate = persons.some(p => p.name.toLowerCase() === normalizedName)
  if (isDuplicate) {
    return response.status(400).json({ error: 'name must be unique' })
  }

  const person = {
    id: generateId(),
    name: name.trim(),
    number: number.trim()
  }

  persons = persons.concat(person)
  response.status(201).json(person)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})