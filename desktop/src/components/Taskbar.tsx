import { useState } from 'react'
import { Settings, Lock } from 'lucide-react'

export type TaskbarWindowItem = {
  id: string
  title: string
  minimized: boolean
}

export function Taskbar({
  windows,
  onToggleWindow,
  onOpenSettings,
  userName,
  onLock,
}: {
  windows: TaskbarWindowItem[]
  onToggleWindow: (id: string) => void
  onOpenSettings: () => void
  userName: string
  onLock: () => void
}) {
  const [profileOpen, setProfileOpen] = useState(false)
  const initial = (userName?.trim()?.[0] ?? 'A').toUpperCase()
  return (
    <div className="absolute left-0 right-0 bottom-0 h-11 bg-black/40 backdrop-blur border-t border-white/10 flex items-center justify-between px-3">
      <div className="flex items-center gap-2">
        <button className="px-2 py-1.5 rounded-md text-white/90 hover:bg-white/10 flex items-center gap-1" onClick={onOpenSettings}>
          <Settings size={16} />
          <span className="text-xs">Settings</span>
        </button>
      </div>
      <div className="flex items-center gap-1">
        {windows.map((w) => (
          <button key={w.id} className={`px-3 py-1.5 rounded-md text-xs border ${w.minimized ? 'border-transparent text-white/70' : 'border-white/20 bg-white/5 text-white'}`} onClick={() => onToggleWindow(w.id)}>
            {w.title}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <ClockWidget />
        <div className="relative">
          <button className="size-8 grid place-items-center rounded-full bg-white/10 border border-white/20 text-sm font-medium text-white" onClick={() => setProfileOpen((v) => !v)}>
            {initial}
          </button>
          {profileOpen && (
            <div className="absolute right-0 bottom-10 w-40 rounded-md border bg-black/70 text-white/90 backdrop-blur shadow-lg p-1">
              <button className="w-full text-left px-2 py-1.5 rounded hover:bg-white/10 flex items-center gap-2" onClick={() => { setProfileOpen(false); onLock() }}>
                <Lock size={14} /> Lock Screen
              </button>
              <button className="w-full text-left px-2 py-1.5 rounded hover:bg-white/10 flex items-center gap-2" onClick={() => { setProfileOpen(false); onOpenSettings() }}>
                <Settings size={14} /> Settings
              </button>
              <div className="px-2 py-1.5 text-[11px] text-white/60">Signed in as {userName}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ClockWidget() {
  const [now, setNow] = useState(() => new Date())
  useState(() => {
    const i = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(i)
  })
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  return <div className="text-white/80 text-xs tabular-nums">{time}</div>
}


