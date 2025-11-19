import { useRouter } from 'next/router'
import useSWR from 'swr'
const fetcher = (url) => fetch(url).then(r=>r.json())

export default function Listing(){
  const router = useRouter()
  const id = router.query.id
  const {data: listings} = useSWR(id? '/api/listings' : null, fetcher)
  if (!listings) return <div className="container"><div className="small">Loading...</div></div>
  const item = listings.find(l=>l.id===id)
  if (!item) return <div className="container"><div className="small">Listing not found</div></div>
  return (
    <div className="container">
      <div className="header"><h2>{item.title}</h2></div>
      <div className="card" style={{marginTop:12}}>
        <div className="small">Posted {new Date(item.createdAt).toLocaleString()}</div>
        <p style={{marginTop:8}}>{item.description}</p>
        <div style={{marginTop:12,fontWeight:700}}>{item.price? 'AED '+item.price : 'Price on request'}</div>
        <div style={{marginTop:12}}>
          <strong>Location:</strong> {item.location || '—'}
        </div>
        <div style={{marginTop:12}}>
          <button className="btn" onClick={()=>{ navigator.clipboard.writeText('seller@example.com'); alert('Seller email copied for demo') }}>Contact Seller</button>
        </div>
      </div>
    </div>
  )
}
