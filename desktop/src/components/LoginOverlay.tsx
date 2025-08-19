import { useState } from 'react'

export function LoginOverlay({ onLogin }: { onLogin: (name: string) => void }) {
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


