import fs from 'fs'
import path from 'path'

const dataDir = path.join(process.cwd(), 'data')
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir)

const files = {
  users: path.join(dataDir, 'users.json'),
  listings: path.join(dataDir, 'listings.json'),
  requirements: path.join(dataDir, 'requirements.json'),
}

function read(file){
  if (!fs.existsSync(file)) return []
  try {
    const raw = fs.readFileSync(file, 'utf8')
    return JSON.parse(raw || '[]')
  } catch (e) {
    return []
  }
}
function writeFile(file, data){
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8')
}

export function list(entity){
  return read(files[entity] || files.listings)
}
export function create(entity, item){
  const arr = read(files[entity])
  arr.unshift(item)
  writeFile(files[entity], arr)
  return item
}
export function find(entity, predicate){
  const arr = read(files[entity])
  return arr.find(predicate)
}
export function update(entity, predicate, patch){
  const arr = read(files[entity])
  const idx = arr.findIndex(predicate)
  if (idx === -1) return null
  arr[idx] = {...arr[idx], ...patch}
  writeFile(files[entity], arr)
  return arr[idx]
}
