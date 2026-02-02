// src/utils/generatePDF.ts
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export async function generateSubscribersListPDF(tickets: Array<any>) {
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' })

  // Title
  pdf.setFontSize(14)
  pdf.text('NSFL Ticket Booked List', 10, 12)

  // Helpers
  const fmtDate = (d: any) => {
    try {
      const dt = new Date(d)
      if (!isNaN(dt.getTime())) {
        const yyyy = dt.getFullYear()
        const mm = String(dt.getMonth() + 1).padStart(2, '0')
        const dd = String(dt.getDate()).padStart(2, '0')
        return `${yyyy}-${mm}-${dd} `
      }
    } catch {}
    return '-'
  }

  // Parse ticket numbers from string/array/object → number[]
  const parseTicketNums = (val: any): number[] => {
    if (!val) return []
    if (typeof val === 'number') return Number.isFinite(val) ? [val] : []
    if (typeof val === 'string') {
      return val
        .split(/[,\s]+/)
        .map((s) => Number(s.trim()))
        .filter((n) => Number.isFinite(n))
    }
    if (Array.isArray(val)) {
      return val
        .map((v) => {
          if (typeof v === 'number') return v
          if (typeof v === 'string') return Number(v)
          if (v && typeof v === 'object') {
            const n = Number(v.seat ?? v.value ?? v.id)
            return Number.isFinite(n) ? n : NaN
          }
          return NaN
        })
        .filter((n) => Number.isFinite(n))
    }
    if (typeof val === 'object') {
      const n = Number((val as any).seat ?? (val as any).value ?? (val as any).id)
      return Number.isFinite(n) ? [n] : []
    }
    return []
  }

  // Return CSV with numbers sorted ascending
  const csvTicketsAsc = (val: any) => {
    const nums = parseTicketNums(val).sort((a, b) => a - b)
    return nums.length ? nums.join(', ') : '-'
  }

  // ---- Sort by Match Date DESC, then by starting ticket ASC ----
  const toTime = (d: any) => {
    const dt = new Date(d)
    return isNaN(dt.getTime()) ? Number.NEGATIVE_INFINITY : dt.getTime()
  }

  const ticketsSorted = [...tickets].sort((a, b) => {
    // 1) Match Date DESC
    const ta = toTime(a?.match_date)
    const tb = toTime(b?.match_date)
    if (ta !== tb) return tb - ta

    // 2) Starting ticket (min of ticketNumbers) ASC
    const aMin = (() => {
      const arr = parseTicketNums(a?.ticketNumbers)
      return arr.length ? Math.min(...arr) : Number.POSITIVE_INFINITY
    })()
    const bMin = (() => {
      const arr = parseTicketNums(b?.ticketNumbers)
      return arr.length ? Math.min(...arr) : Number.POSITIVE_INFINITY
    })()
    if (aMin !== bMin) return aMin - bMin

    // 3) Optional tie-breakers
    const wa = a?.week ?? Number.NEGATIVE_INFINITY
    const wb = b?.week ?? Number.NEGATIVE_INFINITY
    if (wa !== wb) return wb - wa

    return String(a?.transactionId ?? '').localeCompare(String(b?.transactionId ?? ''))
  })

  // Table data
  const head = [['No.', 'Txn ID', 'Name', 'Phone', 'Qty', 'T.No', 'Week', 'Match Date', 'Amt']]

  const body = ticketsSorted.map((t, i) => [
    String(i + 1),
    String(t?.transactionId ?? '-'),
    String(t?.fullName ?? '-'),
    String(t?.phone ?? '-'),
    String(t?.ticketQty ?? '-'),
    csvTicketsAsc(t?.ticketNumbers), // show ticket numbers sorted ascending
    t?.week != null ? String(t.week) : '-',
    fmtDate(t?.match_date),
    t?.amount != null ? `NPR ${t.amount}` : '-',
  ])

  // Layout: margins 8mm; total usable width ~194mm
  autoTable(pdf, {
    startY: 16,
    head,
    body,
    styles: {
      fontSize: 8,
      cellPadding: 2,
      overflow: 'linebreak',
      valign: 'top',
    },
    headStyles: { fontStyle: 'bold' },
    margin: { top: 14, left: 8, right: 8, bottom: 12 },
    columnStyles: {
      0: { cellWidth: 10 }, // No.
      1: { cellWidth: 28 }, // Txn ID
      2: { cellWidth: 40 }, // Name
      3: { cellWidth: 28 }, // Phone
      4: { cellWidth: 8 }, // Qty
      5: { cellWidth: 34 }, // T.No
      6: { cellWidth: 10 }, // Week
      7: { cellWidth: 24 }, // Date
      8: { cellWidth: 12 }, // Amount
    },
    didDrawPage: (data) => {
      const pageCount = (pdf as any).internal.getNumberOfPages()
      pdf.setFontSize(8)
      pdf.text(
        `Page ${data.pageNumber} / ${pageCount}`,
        pdf.internal.pageSize.getWidth() - 8,
        pdf.internal.pageSize.getHeight() - 6,
        { align: 'right' },
      )
    },
    showHead: 'everyPage',
  })

  return pdf
}
