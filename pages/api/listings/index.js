import { list, create } from '../../../lib/db'
import { v4 as uuidv4 } from 'uuid'

export default function handler(req, res){
  if (req.method === 'GET') {
    const q = req.query.q || ''
    const items = list('listings')
    const filtered = items.filter(i => i.title.toLowerCase().includes(q.toLowerCase()))
    return res.status(200).json(filtered)
  }
  if (req.method === 'POST'){
    const { title, description, price, location, userId } = req.body
    if (!title || !userId) return res.status(400).json({error: 'title and userId required'})
    const item = {
      id: uuidv4(), title, description: description||'', price: price||null,
      location: location||'', userId, createdAt: new Date().toISOString()
    }
    create('listings', item)
    return res.status(201).json(item)
  }
  res.status(405).end()
}
