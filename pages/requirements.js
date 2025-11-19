import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Req(){
  const [form, setForm] = useState({title:'',details:''})
  const router = useRouter()
  const submit = async e=>{
    e.preventDefault()
    const userId = 'demo-user-1'
    const res = await fetch('/api/requirements', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({...form, userId})})
    if (res.ok){
      router.push('/')
    } else alert('error')
  }
  return (
    <div className="container">
      <div className="header"><h2>Post a requirement</h2></div>
      <div className="card" style={{marginTop:12}}>
        <form onSubmit={submit}>
          <input className="input" placeholder="Requirement title (e.g. 3-ton forklift for rent)" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
          <textarea className="input" placeholder="Details" value={form.details} onChange={e=>setForm({...form,details:e.target.value})} rows={6} />
          <div style={{textAlign:'right'}}><button className="btn" type="submit">Post requirement</button></div>
        </form>
      </div>
    </div>
  )
}
