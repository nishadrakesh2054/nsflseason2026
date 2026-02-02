// 'use client'

// import React, { useState } from 'react'
// import { generateSubscribersListPDF } from '../utils/generatePDF'

// const PAGE_SIZE = 100

// function getCollectionSlugFromURL() {
//   if (typeof window === 'undefined') return ''
//   const parts = window.location.pathname.split('/')
//   const i = parts.indexOf('collections')
//   return i !== -1 ? parts[i + 1] : ''
// }

// // Fetch all docs with pagination
// async function fetchAllDocs(slug: string) {
//   const all: any[] = []
//   let page = 1
//   let totalPages = 1

//   do {
//     const url = `/api/${slug}?limit=${PAGE_SIZE}&page=${page}&depth=0`
//     const res = await fetch(url, { credentials: 'include' })
//     const data = await res.json()
//     all.push(...(data?.docs ?? []))
//     totalPages = data?.totalPages ?? 1
//     page += 1
//   } while (page <= totalPages)

//   return all
// }

// export const DownloadPDFButton: React.FC = () => {
//   const [busy, setBusy] = useState(false)
//   const [status, setStatus] = useState<string | null>(null)

//   const handleDownload = async () => {
//     try {
//       setBusy(true)
//       setStatus('Fetching Tickets..')
//       const slug = getCollectionSlugFromURL() || 'tickets'
//       const docs = await fetchAllDocs(slug)

//       setStatus(`Generating PDF for ${docs.length} email${docs.length === 1 ? '' : 's'}…`)
//       const pdf = await generateSubscribersListPDF(docs)
//       const stamp = new Date().toISOString().slice(0, 10)
//       pdf.save(`${slug}.pdf`)
//     } catch (err) {
//       console.error('PDF generation failed:', err)
//       alert('Failed to generate PDF. Please try again.')
//     } finally {
//       setBusy(false)
//       setStatus(null)
//     }
//   }

//   return (
//     <button
//       onClick={handleDownload}
//       disabled={busy}
//       style={{
//         backgroundColor: '#007E33',
//         color: '#fff',
//         border: 'none',
//         padding: '6px 12px',
//         borderRadius: '4px',
//         cursor: busy ? 'default' : 'pointer',
//         whiteSpace: 'nowrap',
//       }}
//       title="Download a PDF of all Tickets"
//     >
//       {busy ? status || 'Working…' : 'Download Tickets PDF'}
//     </button>
//   )
// }

// export default DownloadPDFButton

'use client'

import React, { useState } from 'react'
import { generateSubscribersListPDF } from '../utils/generatePDF'

const PAGE_SIZE = 100

function getCollectionSlugFromURL() {
  if (typeof window === 'undefined') return ''
  const parts = window.location.pathname.split('/')
  const i = parts.indexOf('collections')
  return i !== -1 ? parts[i + 1] : ''
}

// Generic, paginated fetch with custom query params
async function fetchDocsWithQuery(slug: string, query: Record<string, string>) {
  const all: any[] = []
  let page = 1
  let totalPages = 1

  do {
    const params = new URLSearchParams({
      limit: String(PAGE_SIZE),
      page: String(page),
      depth: '0',
      ...query,
    })
    const res = await fetch(`/api/${slug}?${params.toString()}`, {
      credentials: 'include',
    })
    if (!res.ok) throw new Error(`Fetch failed (${res.status})`)
    const data = await res.json()
    all.push(...(data?.docs ?? []))
    totalPages = data?.totalPages ?? 1
    page += 1
  } while (page <= totalPages)

  return all
}

export const DownloadPDFButton: React.FC = () => {
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<string | null>(null)
  const [weekStr, setWeekStr] = useState('') // <-- admin inputs week here

  const handleDownload = async () => {
    try {
      const slug = getCollectionSlugFromURL() || 'payment-ticket'

      const week = Number(weekStr)
      if (!Number.isFinite(week) || week <= 0) {
        alert('Please enter a valid week number (e.g., 5).')
        return
      }

      setBusy(true)
      setStatus(`Fetching week ${week} tickets…`)

      // Payload filter: where[week][equals]=<week>
      const docs = await fetchDocsWithQuery(slug, {
        'where[week][equals]': String(week),
      })

      if (!docs.length) {
        alert(`No records found for week ${week}.`)
        return
      }

      setStatus(`Generating PDF for ${docs.length} record${docs.length === 1 ? '' : 's'}…`)
      const pdf = await generateSubscribersListPDF(docs)

      const stamp = new Date().toISOString().slice(0, 10)
      pdf.save(`${slug}-week-${week}-${stamp}.pdf`)
    } catch (err) {
      console.error('PDF generation failed:', err)
      alert('Failed to generate PDF. Please try again.')
    } finally {
      setBusy(false)
      setStatus(null)
    }
  }

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <input
        type="number"
        min={1}
        value={weekStr}
        onChange={(e) => setWeekStr(e.target.value)}
        placeholder="Week (e.g., 5)"
        style={{
          width: 120,
          padding: '6px 8px',
          border: '1px solid #ccc',
          borderRadius: 4,
        }}
      />

      <button
        onClick={handleDownload}
        disabled={busy}
        style={{
          backgroundColor: '#007E33',
          color: '#fff',
          border: 'none',
          padding: '6px 12px',
          borderRadius: '4px',
          cursor: busy ? 'default' : 'pointer',
          whiteSpace: 'nowrap',
        }}
        title="Download a PDF of this week's tickets"
      >
        {busy ? status || 'Working…' : 'Download Week PDF'}
      </button>
    </div>
  )
}

export default DownloadPDFButton
