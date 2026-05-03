import { mockObjects } from './mockData'

const BASE_URL = 'https://api.restful-api.dev'
const USE_MOCK = true

export async function fetchAllObjects() {
  if (USE_MOCK) return mockObjects
  const response = await fetch(`${BASE_URL}/objects`, {
    headers: { 'x-api-key': API_KEY }
  })
  if (!response.ok) throw new Error('Erreur de récupération des objets')
  return response.json()
}

export async function fetchObjectById(id) {
  if (USE_MOCK) return mockObjects.find(o => o.id === id) ?? null
  const response = await fetch(`${BASE_URL}/objects/${id}`, {
    headers: { 'x-api-key': API_KEY }
  })
  if (!response.ok) throw new Error('Erreur de récupération de l\'objet')
  return response.json()
}