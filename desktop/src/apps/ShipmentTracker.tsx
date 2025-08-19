import { useMemo, useState } from 'react'

type Shipment = {
  id: string
  status: 'In Transit' | 'Delivered' | 'Delayed'
  origin: string
  destination: string
  eta: string
}

const SAMPLE: Shipment[] = [
  { id: 'ABC123', status: 'In Transit', origin: 'Los Angeles, CA', destination: 'Dallas, TX', eta: '2025-08-22' },
  { id: 'ZX-4481', status: 'Delivered', origin: 'Shenzhen, CN', destination: 'Memphis, TN', eta: '2025-08-15' },
  { id: 'FOO-42', status: 'Delayed', origin: 'Newark, NJ', destination: 'Toronto, ON', eta: '2025-08-21' },
]

export function ShipmentTrackerApp() {
  const [query, setQuery] = useState('')
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SAMPLE
    return SAMPLE.filter((s) => s.id.toLowerCase().includes(q))
  }, [query])

  return (
    <div className="p-4 h-full flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <input
          className="w-72 rounded-md border px-3 py-2 text-sm bg-background"
          placeholder="Search by tracking ID..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="overflow-auto border rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr className="text-left">
              <th className="px-3 py-2">Tracking ID</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Origin</th>
              <th className="px-3 py-2">Destination</th>
              <th className="px-3 py-2">ETA</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((s) => (
              <tr key={s.id} className="odd:bg-background even:bg-muted/40">
                <td className="px-3 py-2 font-medium">{s.id}</td>
                <td className="px-3 py-2">{s.status}</td>
                <td className="px-3 py-2">{s.origin}</td>
                <td className="px-3 py-2">{s.destination}</td>
                <td className="px-3 py-2">{s.eta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}


