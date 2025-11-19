import { create, find } from '../../../lib/db'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'

export default async function handler(req, res){
  if (req.method !== 'POST') return res.status(405).end()
  const { name, email, password } = req.body
  if (!email || !password) return res.status(400).json({error: 'email & password required'})
  const exists = find('users', u => u.email === email)
  if (exists) return res.status(409).json({error: 'email exists'})
  const hash = await bcrypt.hash(password, 10)
  const user = { id: uuidv4(), name: name||'', email, password: hash, createdAt: new Date().toISOString() }
  create('users', user)
  const { password: p, ...safe } = user
  return res.status(201).json(safe)
}
