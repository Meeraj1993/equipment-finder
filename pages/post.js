import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Post(){
  const [form, setForm] = useState({title:'',description:'',price:'',location:''})
  const router = useRouter()
  const submit = async e=>{
    e.preventDefault()
    // for demo: using a static demo user id
    const userId = 'demo-user-1'
    const res = await fetch('/api/listings', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({...form, userId})})
    if (res.ok){
      const json = await res.json()
      router.push(`/listing/${json.id}`)
    } else {
      alert('Error creating listing')
    }
  }
  return (
    <div className="container">
      <div className="header">
        <h2>Post equipment</h2>
      </div>
      <div className="card" style={{marginTop:12}}>
        <form onSubmit={submit}>
          <input className="input" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
          <textarea className="input" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} rows={6} />
          <input className="input" placeholder="Price (AED)" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} />
          <input className="input" placeholder="Location" value={form.location} onChange={e=>setForm({...form,location:e.target.value})} />
          <div style={{textAlign:'right'}}><button className="btn" type="submit">Submit listing</button></div>
        </form>
      </div>
    </div>
  )
}
