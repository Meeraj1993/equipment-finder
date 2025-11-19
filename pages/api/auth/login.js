import { find } from '../../../lib/db'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-me'

export default async function handler(req, res){
  if (req.method !== 'POST') return res.status(405).end()
  const { email, password } = req.body
  const user = find('users', u => u.email === email)
  if (!user) return res.status(401).json({error: 'invalid credentials'})
  const ok = await bcrypt.compare(password, user.password)
  if (!ok) return res.status(401).json({error: 'invalid credentials'})
  const token = jwt.sign({ sub: user.id, email: user.email }, SECRET, { expiresIn: '7d' })
  const { password: p, ...safe } = user
  res.status(200).json({ user: safe, token })
}
