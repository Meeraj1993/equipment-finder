import useSWR from 'swr'
import Link from 'next/link'
const fetcher = url => fetch(url).then(r=>r.json())

export default function Dashboard(){
  const {data:listings} = useSWR('/api/listings', fetcher)
  const {data:reqs} = useSWR('/api/requirements', fetcher)
  return (
    <div className="container">
      <div className="header">
        <h2>My Dashboard (Demo)</h2>
        <Link href="/post"><a className="btn">New Listing</a></Link>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 300px',gap:12,marginTop:16}}>
        <div className="card">
          <h4>Your listings</h4>
          {!listings && <div className="small">Loading...</div>}
          {listings && listings.map(l=>(
            <div key={l.id} style={{padding:'8px 0',borderBottom:'1px solid #eee'}}>
              <strong>{l.title}</strong>
              <div className="small">{l.location} • {new Date(l.createdAt).toLocaleDateString()}</div>
            </div>
          ))}
        </div>
        <div className="card">
          <h4>Latest requirements</h4>
          {!reqs && <div className="small">Loading...</div>}
          {reqs && reqs.map(r=>(
            <div key={r.id} style={{padding:'8px 0',borderBottom:'1px solid #eee'}}>
              <strong>{r.title}</strong>
              <div className="small">{new Date(r.createdAt).toLocaleDateString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
