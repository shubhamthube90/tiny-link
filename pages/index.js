import { useEffect, useState } from 'react'

const API = '/api/links'
const BASE = process.env.NEXT_PUBLIC_BASE_URL || ''

function shortUrl(code) {
  return (BASE ? BASE.replace(/\/$/, '') : '') + '/' + code
}

export default function Dashboard() {
  const [links, setLinks] = useState(null)
  const [loading, setLoading] = useState(false)
  const [url, setUrl] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [creating, setCreating] = useState(false)

  useEffect(() => { fetchLinks() }, [])

  async function fetchLinks() {
    setLoading(true)
    const res = await fetch(API)
    const data = await res.json()
    setLinks(data)
    setLoading(false)
  }

  async function handleCreate(e) {
    e.preventDefault()
    setError('')
    if (!url) { setError('Please enter a URL'); return }
    setCreating(true)
    const res = await fetch(API, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ url, code: code || undefined }) })
    if (res.status === 201) {
      setUrl(''); setCode('')
      await fetchLinks()
    } else if (res.status === 409) {
      const body = await res.json()
      setError(body.error || 'Code exists')
    } else {
      const body = await res.json().catch(()=>({}))
      setError(body.error || 'Failed to create')
    }
    setCreating(false)
  }

  async function handleDelete(code) {
    if (!confirm('Delete this link?')) return
    await fetch(`/api/links/${code}`, { method: 'DELETE' })
    await fetchLinks()
  }

  return (
    <div className='container'>
      <div className='header'>
        <h1>TinyLink</h1>
        <div className='small'>Shorten URLs — Dashboard</div>
      </div>

      <div className='card' style={{ marginBottom: 12 }}>
        <form onSubmit={handleCreate}>
          <div className='row' style={{ alignItems: 'center' }}>
            <div className='col'>
              <input className='input' placeholder='https://example.com/path' value={url} onChange={e=>setUrl(e.target.value)} />
            </div>
            <div style={{ width: 160 }}>
              <input className='input-small' placeholder='Custom code (6-8 chars)' value={code} onChange={e=>setCode(e.target.value)} />
            </div>
            <div>
              <button className='btn' disabled={creating}>{creating? 'Creating...' : 'Create'}</button>
            </div>
          </div>
          {error && <div style={{ marginTop:8, color:'crimson' }}>{error}</div>}
        </form>
      </div>

      <div className='card'>
        <h3 style={{ marginTop:0 }}>Links</h3>
        {loading && <div className='small'>Loading…</div>}
        {!loading && links && links.length === 0 && <div className='small'>No links yet — create one above.</div>}
        {!loading && links && links.length > 0 && (
          <table className='table'>
            <thead>
              <tr>
                <th>Code</th>
                <th>Target URL</th>
                <th>Clicks</th>
                <th>Last clicked</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {links.map(l=>(
                <tr key={l.code}>
                  <td><a className='code-link' href={'/code/'+l.code}>{l.code}</a></td>
                  <td title={l.url} style={{maxWidth:360, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}><a href={l.url} target='_blank' rel='noreferrer'>{l.url}</a></td>
                  <td>{l.clicks}</td>
                  <td className='small'>{l.lastClicked ? new Date(l.lastClicked).toLocaleString() : '—'}</td>
                  <td>
                    <div style={{display:'flex',gap:8}}>
                      <button className='btn secondary' onClick={async ()=>{ await navigator.clipboard.writeText(shortUrl(l.code)); alert('Copied') }}>Copy</button>
                      <button className='btn' onClick={()=>handleDelete(l.code)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={{ marginTop:12 }} className='small'>Health: <a href='/healthz'>/healthz</a></div>
    </div>
  )
}
