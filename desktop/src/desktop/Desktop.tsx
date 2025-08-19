import { useCallback, useMemo, useRef, useState } from 'react'
import { DesktopIcon, DesktopAppWindow } from './types'
import { DocumentsApp } from '../apps/Documents'
import { ShipmentTrackerApp } from '../apps/ShipmentTracker'
import { Window } from '../components/Window'
import { ExternalLink, FileText, Folder, Settings, Lock, UserCircle2, Clock, Globe } from 'lucide-react'

type WindowState = {
  id: string
  title: string
  zIndex: number
  position: { x: number; y: number }
  size: { width: number; height: number }
  minimized: boolean
  content: React.ReactNode
}

export function Desktop() {
  const [zTop, setZTop] = useState(10)
  const [windows, setWindows] = useState<WindowState[]>([])
  const [locked, setLocked] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [userName, setUserName] = useState('Alex Doe')
  const desktopRef = useRef<HTMLDivElement | null>(null)

  const userInitial = (userName?.trim()?.[0] ?? 'A').toUpperCase()

  const icons: DesktopIcon[] = useMemo(
    () => [
      { id: 'docs-folder', label: 'Documents', icon: <Folder size={28} />, opens: 'app', appId: 'docs' },
      { id: 'tracker', label: 'Shipment Tracker', icon: <Globe size={28} />, opens: 'app', appId: 'tracker' },
      { id: 'invoice', label: 'Invoice.pdf', icon: <FileText size={28} />, opens: 'link', url: 'https://example.com/invoice.pdf' },
    ],
    [],
  )

  const availableApps: Record<string, DesktopAppWindow> = useMemo(
    () => ({
      docs: {
        id: 'docs',
        title: 'Documents',
        initialSize: { width: 920, height: 560 },
        content: <DocumentsApp />,
      },
      tracker: {
        id: 'tracker',
        title: 'Shipment Tracker',
        initialSize: { width: 900, height: 520 },
        content: <ShipmentTrackerApp />,
      },
      settings: {
        id: 'settings',
        title: 'Settings',
        initialSize: { width: 520, height: 420 },
        content: (
          <div className="p-5 text-sm space-y-4">
            <div>
              <h3 className="text-base font-medium mb-2">Profile</h3>
              <div className="flex items-center gap-3">
                <div className="size-8 grid place-items-center rounded-full bg-foreground/10 text-foreground text-xs font-medium">
                  {userInitial}
                </div>
                <div>
                  <div className="text-foreground/90">{userName}</div>
                  <div className="text-foreground/60 text-xs">Logged in</div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-base font-medium mb-2">Appearance</h3>
              <p className="text-foreground/70 text-xs">This is a placeholder. We can wire theme toggles here.</p>
            </div>
          </div>
        ),
      },
    }),
    [userInitial, userName],
  )

  const bringToFront = useCallback((id: string) => {
    setWindows((prev) => {
      const maxZ = Math.max(10, ...prev.map((w) => w.zIndex)) + 1
      setZTop(maxZ)
      return prev.map((w) => (w.id === id ? { ...w, zIndex: maxZ } : w))
    })
  }, [])

  const spawnWindow = useCallback((opts: { id?: string; title: string; content: React.ReactNode; size?: { width: number; height: number } }) => {
    const nextZ = zTop + 1
    setZTop(nextZ)
    setWindows((prev) => [
      ...prev,
      {
        id: opts.id ?? `win-${Date.now()}`,
        title: opts.title,
        zIndex: nextZ,
        position: { x: 80 + (prev.length % 6) * 24, y: 80 + (prev.length % 6) * 24 },
        size: opts.size ?? { width: 720, height: 420 },
        minimized: false,
        content: opts.content,
      },
    ])
  }, [zTop])

  const openIcon = useCallback(
    (icon: DesktopIcon) => {
      if (icon.opens === 'link' && icon.url) {
        spawnWindow({ title: icon.label, size: { width: 900, height: 560 }, content: <iframe src={icon.url} className="w-full h-full border-0" sandbox="allow-same-origin allow-scripts allow-forms allow-popups" /> })
        return
      }

      if (icon.opens === 'app' && icon.appId && availableApps[icon.appId]) {
        const app = availableApps[icon.appId]
        spawnWindow({ title: app.title, content: app.content, size: app.initialSize })
      }
    },
    [availableApps, spawnWindow],
  )

  const onClose = useCallback((id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id))
  }, [])

  const onMinimize = useCallback((id: string) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)))
  }, [])

  const onToggleWindow = useCallback((id: string) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: !w.minimized } : w)))
    bringToFront(id)
  }, [bringToFront])

  const onDrag = useCallback((id: string, dx: number, dy: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, position: { x: w.position.x + dx, y: w.position.y + dy } } : w)))
  }, [])

  const onResize = useCallback((id: string, dw: number, dh: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, size: { width: Math.max(360, w.size.width + dw), height: Math.max(240, w.size.height + dh) } } : w)))
  }, [])

  return (
    <div ref={desktopRef} className="relative w-full h-screen bg-[radial-gradient(60%_80%_at_50%_20%,oklch(0.16_0.03_260)_0%,transparent_80%),radial-gradient(60%_80%_at_60%_60%,oklch(0.2_0.03_260)_0%,transparent_85%)]">
      {/* Desktop icons */}
      <div className="absolute inset-0 p-6 grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-4 content-start">
        {icons.map((icon) => (
          <button key={icon.id} onDoubleClick={() => openIcon(icon)} className="group flex flex-col items-center gap-2 rounded-md p-2 hover:bg-white/5 active:scale-[0.98] transition select-none">
            <div className="grid place-items-center size-16 rounded-md bg-black/20 text-white border border-white/10">
              {icon.icon}
            </div>
            <span className="text-xs text-white/90 text-center break-words">{icon.label}</span>
          </button>
        ))}
      </div>

      {/* Windows */}
      {windows.map((w) => (
        <Window
          key={w.id}
          id={w.id}
          title={w.title}
          zIndex={w.zIndex}
          position={w.position}
          size={w.size}
          minimized={w.minimized}
          onFocus={() => bringToFront(w.id)}
          onClose={() => onClose(w.id)}
          onMinimize={() => onMinimize(w.id)}
          onResize={(dw, dh) => onResize(w.id, dw, dh)}
          onDrag={(dx, dy) => onDrag(w.id, dx, dy)}
        >
          {w.content}
        </Window>
      ))}

      {/* Taskbar */}
      <div className="absolute left-0 right-0 bottom-0 h-11 bg-black/40 backdrop-blur border-t border-white/10 flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <button className="px-2 py-1.5 rounded-md text-white/90 hover:bg-white/10 flex items-center gap-1" onClick={() => spawnWindow({ title: 'Settings', content: availableApps.settings.content!, size: availableApps.settings.initialSize })}>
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
            <button className="size-8 grid place-items-center rounded-full bg-white/10 border border-white/20 text-sm font-medium text-white" onClick={() => setProfileMenuOpen((v) => !v)}>
              {userInitial}
            </button>
            {profileMenuOpen && (
              <div className="absolute right-0 bottom-10 w-40 rounded-md border bg-black/70 text-white/90 backdrop-blur shadow-lg p-1">
                <button className="w-full text-left px-2 py-1.5 rounded hover:bg-white/10 flex items-center gap-2" onClick={() => { setProfileMenuOpen(false); setLocked(true) }}>
                  <Lock size={14} /> Lock Screen
                </button>
                <button className="w-full text-left px-2 py-1.5 rounded hover:bg-white/10 flex items-center gap-2" onClick={() => { setProfileMenuOpen(false); spawnWindow({ title: 'Settings', content: availableApps.settings.content!, size: availableApps.settings.initialSize }) }}>
                  <Settings size={14} /> Settings
                </button>
                <div className="px-2 py-1.5 text-[11px] text-white/60">Signed in as {userName}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {locked && (
        <LoginOverlay onLogin={(name) => { setUserName(name || 'Alex Doe'); setLocked(false) }} />
      )}
    </div>
  )
}

function ClockWidget() {
  const [now, setNow] = useState(() => new Date())
  // simple ticking clock
  useState(() => {
    const i = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(i)
  })
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  return <div className="text-white/80 text-xs tabular-nums">{time}</div>
}

function LoginOverlay({ onLogin }: { onLogin: (name: string) => void }) {
  const [name, setName] = useState('Alex Doe')
  const [password, setPassword] = useState('')
  return (
    <div className="absolute inset-0 z-[10000] grid place-items-center bg-[radial-gradient(60%_80%_at_50%_20%,oklch(0.1_0.02_260)_0%,transparent_80%)]/80 backdrop-blur-sm">
      <div className="w-[360px] rounded-xl border border-white/15 bg-black/60 text-white p-6 space-y-4 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="size-10 grid place-items-center rounded-full bg-white/10 border border-white/20 text-sm font-medium">{(name?.[0] ?? 'A').toUpperCase()}</div>
          <div>
            <div className="text-lg font-semibold">Welcome back</div>
            <div className="text-white/70 text-xs">Sign in to continue</div>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <label className="block text-xs mb-1 text-white/80">Name</label>
            <input className="w-full rounded-md border border-white/20 bg-transparent px-3 py-2 text-sm" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs mb-1 text-white/80">Password</label>
            <input type="password" className="w-full rounded-md border border-white/20 bg-transparent px-3 py-2 text-sm" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button className="w-full rounded-md bg-white/90 text-black py-2 text-sm font-medium hover:bg-white" onClick={() => onLogin(name)}>
            Sign in
          </button>
        </div>
      </div>
    </div>
  )
}


