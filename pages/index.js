import useSWR from 'swr'
import Link from 'next/link'
import { useState } from 'react'

const fetcher = (url) => fetch(url).then(r=>r.json())

export default function Home(){
  const [q, setQ] = useState('')
  const {data:listings} = useSWR(`/api/listings?q=${encodeURIComponent(q)}`, fetcher)
  return (
    <div className="container">
      <header className="header">
        <h1>Equipment Finder</h1>
        <div>
          <Link href="/post"><a className="btn">Post equipment</a></Link>
          <Link href="/requirements"><a style={{marginLeft:8}} className="btn">Post requirement</a></Link>
        </div>
      </header>

      <div style={{marginTop:16}} className="card">
        <input className="input" placeholder="Search listings..." value={q} onChange={e=>setQ(e.target.value)} />
        <h3 style={{marginTop:12}}>Latest listings</h3>
        <div>
          {!listings && <div className="small">Loading...</div>}
          {listings && listings.length===0 && <div className="small">No listings yet.</div>}
          {listings && listings.map(item=>(
            <div key={item.id} className="listing">
              <div style={{flex:1}}>
                <Link href={`/listing/${item.id}`}><a><strong>{item.title}</strong></a></Link>
                <div className="small">{item.location} • {new Date(item.createdAt).toLocaleDateString()}</div>
                <div style={{marginTop:6}}>{item.description}</div>
              </div>
              <div style={{width:140,textAlign:'right'}}>
                <div style={{fontWeight:700}}>{item.price? 'AED '+item.price : 'Price on request'}</div>
                <div style={{marginTop:8}}><Link href={`/listing/${item.id}`}><a className="btn">View</a></Link></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
