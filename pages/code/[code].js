import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

export default function CodePage() {
  const router = useRouter()
  const { code } = router.query
  const [link, setLink] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!code) return
    fetch(`/api/links/${code}`).then(async r=>{
      if (r.status === 200) {
        setLink(await r.json())
      } else {
        setLink(null)
      }
      setLoading(false)
    })
  }, [code])

  if (loading) return <div className='container'><div className='card'>Loading…</div></div>
  if (!link) return <div className='container'><div className='card'>Not found</div></div>

  return (
    <div className='container'>
      <div className='header'>
        <h1>Stats — {link.code}</h1>
        <div className='small'>Details for this short link</div>
      </div>

      <div className='card'>
        <p><strong>Short:</strong> <span className='code-link'>{window?.location?.origin}/{link.code}</span></p>
        <p><strong>Target:</strong> <a href={link.url} target='_blank' rel='noreferrer'>{link.url}</a></p>
        <p><strong>Clicks:</strong> {link.clicks}</p>
        <p><strong>Created:</strong> {new Date(link.createdAt).toLocaleString()}</p>
        <p><strong>Last clicked:</strong> {link.lastClicked ? new Date(link.lastClicked).toLocaleString() : '—'}</p>
      </div>
    </div>
  )
}
