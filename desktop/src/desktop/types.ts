import type { ReactNode } from 'react'
export type DesktopIcon = {
  id: string
  label: string
  icon?: ReactNode
  opens: 'app' | 'link'
  appId?: string
  url?: string
}

export type DesktopAppWindow = {
  id: string
  title: string
  content: ReactNode
  initialSize?: { width: number; height: number }
}


