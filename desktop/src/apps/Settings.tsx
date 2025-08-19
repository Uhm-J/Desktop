export function SettingsApp({ userName }: { userName: string }) {
  const initial = (userName?.trim()?.[0] ?? 'A').toUpperCase()
  return (
    <div className="p-5 text-sm space-y-4">
      <div>
        <h3 className="text-base font-medium mb-2">Profile</h3>
        <div className="flex items-center gap-3">
          <div className="size-8 grid place-items-center rounded-full bg-foreground/10 text-foreground text-xs font-medium">
            {initial}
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
  )
}


