import { Folder, Image, FileText, FileArchive, MoreHorizontal, Search, ChevronRight } from 'lucide-react'

type FolderTile = { id: string; name: string; size: string }
type Owner = { name: string; initial: string }
type Row = {
  id: string
  type: 'folder' | 'image' | 'text' | 'pdf' | 'zip'
  name: string
  size: string
  owner: Owner
  year: number
  uploaded: string
}

const RECENT: FolderTile[] = [
  { id: 'clients', name: 'Clients', size: '89.17 kb' },
  { id: 'agreements-1', name: 'Agreements', size: '89.17 kb' },
  { id: 'important', name: 'Important', size: '89.17 kb' },
  { id: 'agreement', name: 'Agreement', size: '89.17 kb' },
  { id: 'client', name: 'Client', size: '89.17 kb' },
  { id: 'prio', name: 'Prio', size: '89.17 kb' },
  { id: 'inbox', name: 'Inbox', size: '89.17 kb' },
  { id: 'portfolio', name: 'Portfolio', size: '89.17 kb' },
  { id: 'folder-2', name: 'Folder 2', size: '89.17 kb' },
]

const ROWS: Row[] = [
  { id: 'inbox', type: 'folder', name: 'Inbox', size: '89.17 kb', owner: { name: 'Sam', initial: 'S' }, year: 2023, uploaded: 'Jan 11, 2023' },
  { id: 'exports', type: 'folder', name: 'Exports', size: '89.17 kb', owner: { name: 'Gabriel', initial: 'G' }, year: 2022, uploaded: 'Dec 11, 2022' },
  { id: 'contract-1', type: 'image', name: 'Contract 1.jpeg', size: '89.17 kb', owner: { name: 'Lauren', initial: 'L' }, year: 2022, uploaded: 'Jan 11, 2023' },
  { id: 'client-list', type: 'text', name: 'Client list.txt', size: '89.17 kb', owner: { name: 'Lauren', initial: 'L' }, year: 2023, uploaded: 'Jan 11, 2023' },
  { id: 'agreement-pdf', type: 'pdf', name: 'Agreement.pdf', size: '2.16 mb', owner: { name: 'Carl', initial: 'C' }, year: 2023, uploaded: 'Jan 11, 2023' },
  { id: 'portfolio-zip', type: 'zip', name: 'Portfolio.zip', size: '89.17 kb', owner: { name: 'Lauren', initial: 'L' }, year: 2023, uploaded: 'Jan 11, 2023' },
  { id: 'options-pdf', type: 'pdf', name: 'Options.pdf', size: '89.17 kb', owner: { name: 'Carl', initial: 'C' }, year: 2023, uploaded: 'Jan 11, 2023' },
  { id: 'list-txt', type: 'text', name: 'List.txt', size: '89.17 kb', owner: { name: 'Lauren', initial: 'L' }, year: 2023, uploaded: 'Jan 11, 2023' },
]

function OwnerAvatar({ owner }: { owner: Owner }) {
  return (
    <div className="flex items-center gap-2">
      <div className="size-6 grid place-items-center rounded-full bg-white/10 text-white text-[10px] font-medium border border-white/15">
        {owner.initial}
      </div>
      <span className="text-xs text-foreground/80">{owner.name}</span>
    </div>
  )
}

function TypeIcon({ type }: { type: Row['type'] }) {
  const className = 'text-foreground/90'
  if (type === 'folder') return <Folder size={16} className={className} />
  if (type === 'image') return <Image size={16} className={className} />
  if (type === 'zip') return <FileArchive size={16} className={className} />
  if (type === 'pdf') return <FileText size={16} className={className} />
  return <FileText size={16} className={className} />
}

export function DocumentsApp() {
  return (
    <div className="h-full overflow-auto p-6 text-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-medium">Recent activity</h2>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-foreground/50" />
            <input className="bg-background border rounded-md pl-7 pr-2 py-1.5 text-xs w-56" placeholder="Search" />
          </div>
        </div>
      </div>

      {/* Recent folders grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {RECENT.map((f) => (
          <button key={f.id} className="group flex flex-col items-start gap-2">
            <div className="size-14 rounded-md border bg-gradient-to-br from-white/5 to-transparent grid place-items-center">
              <Folder className="text-foreground/80" />
            </div>
            <div className="text-left">
              <div className="text-foreground/90 text-xs">{f.name}</div>
              <div className="text-foreground/60 text-[10px]">{f.size}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Breadcrumb and actions */}
      <div className="flex items-center justify-between mt-8 mb-3">
        <div className="flex items-center gap-1 text-xs text-foreground/70">
          <span>All</span>
          <ChevronRight size={14} />
          <span className="font-medium text-foreground">Folder 1</span>
        </div>
        <div className="flex items-center gap-2 text-foreground/70">
          <button className="size-8 grid place-items-center rounded-md border hover:bg-white/5">
            <Search size={16} />
          </button>
          <button className="size-8 grid place-items-center rounded-md border hover:bg-white/5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 7H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M6 12H18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M10 17H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
          <button className="size-8 grid place-items-center rounded-md border hover:bg-white/5">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 4H10V11H3V4Z" stroke="currentColor" strokeWidth="1.5"/><path d="M14 4H21V11H14V4Z" stroke="currentColor" strokeWidth="1.5"/><path d="M3 13H10V20H3V13Z" stroke="currentColor" strokeWidth="1.5"/><path d="M14 13H21V20H14V13Z" stroke="currentColor" strokeWidth="1.5"/></svg>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr className="text-left">
              <th className="px-3 py-2 font-medium">Name</th>
              <th className="px-3 py-2 font-medium">Owner</th>
              <th className="px-3 py-2 font-medium">Year</th>
              <th className="px-3 py-2 font-medium">Uploaded</th>
              <th className="px-3 py-2 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r, i) => (
              <tr key={r.id} className="border-t odd:bg-background even:bg-muted/30">
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2">
                    <TypeIcon type={r.type} />
                    <div className="flex flex-col">
                      <span className="text-foreground/90">{r.name}</span>
                      <span className="text-[10px] text-foreground/60">{r.size}</span>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-2"><OwnerAvatar owner={r.owner} /></td>
                <td className="px-3 py-2">{r.year}</td>
                <td className="px-3 py-2">{r.uploaded}</td>
                <td className="px-3 py-2">
                  <div className="flex justify-end">
                    <button className="size-8 grid place-items-center rounded-md hover:bg-white/5">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

