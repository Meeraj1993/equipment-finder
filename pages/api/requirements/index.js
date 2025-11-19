import { create, list } from '../../../lib/db'
import { v4 as uuidv4 } from 'uuid'

export default function handler(req, res){
  if (req.method === 'GET') {
    return res.status(200).json(list('requirements'))
  }
  if (req.method === 'POST'){
    const { title, details, userId } = req.body
    if (!title || !userId) return res.status(400).json({error: 'title and userId required'})
    const item = { id: uuidv4(), title, details: details||'', userId, createdAt: new Date().toISOString() }
    create('requirements', item)
    return res.status(201).json(item)
  }
  res.status(405).end()
}
