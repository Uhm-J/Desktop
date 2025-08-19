import { useRef } from 'react'
import { Minus, Maximize2, X } from 'lucide-react'

export type WindowProps = {
  id: string
  title: string
  zIndex: number
  position: { x: number; y: number }
  size: { width: number; height: number }
  minimized?: boolean
  onFocus: () => void
  onClose: () => void
  onMinimize: () => void
  onDrag: (dx: number, dy: number) => void
  onResize: (dw: number, dh: number) => void
  children: React.ReactNode
}

export function Window({ title, zIndex, position, size, minimized, onFocus, onClose, onMinimize, onDrag, onResize, children }: WindowProps) {
  const draggingRef = useRef<{ x: number; y: number } | null>(null)
  const resizingRef = useRef<{ x: number; y: number } | null>(null)

  const startDrag = (e: React.MouseEvent) => {
    draggingRef.current = { x: e.clientX, y: e.clientY }
    onFocus()
    window.addEventListener('mousemove', handleDrag)
    window.addEventListener('mouseup', stopDrag)
  }
  const handleDrag = (e: MouseEvent) => {
    if (!draggingRef.current) return
    const dx = e.clientX - draggingRef.current.x
    const dy = e.clientY - draggingRef.current.y
    draggingRef.current = { x: e.clientX, y: e.clientY }
    onDrag(dx, dy)
  }
  const stopDrag = () => {
    draggingRef.current = null
    window.removeEventListener('mousemove', handleDrag)
    window.removeEventListener('mouseup', stopDrag)
  }

  const startResize = (e: React.MouseEvent) => {
    e.stopPropagation()
    resizingRef.current = { x: e.clientX, y: e.clientY }
    onFocus()
    window.addEventListener('mousemove', handleResize)
    window.addEventListener('mouseup', stopResize)
  }
  const handleResize = (e: MouseEvent) => {
    if (!resizingRef.current) return
    const dw = e.clientX - resizingRef.current.x
    const dh = e.clientY - resizingRef.current.y
    resizingRef.current = { x: e.clientX, y: e.clientY }
    onResize(dw, dh)
  }
  const stopResize = () => {
    resizingRef.current = null
    window.removeEventListener('mousemove', handleResize)
    window.removeEventListener('mouseup', stopResize)
  }

  if (minimized) return null

  return (
    <div
      className="absolute rounded-xl overflow-hidden bg-card text-card-foreground shadow-2xl border border-white/10"
      style={{ left: position.x, top: position.y, width: size.width, height: size.height, zIndex }}
      onMouseDown={onFocus}
    >
      <div className="cursor-move bg-black/30 text-white flex items-center gap-2 px-3 py-2 select-none" onMouseDown={startDrag}>
      
        <span className="ml-2 text-xs opacity-90">{title}</span>
        <div className="ml-auto flex items-center gap-2">
          <button className="p-1 hover:bg-white/10 rounded" aria-label="Minimize" onClick={(e) => { e.stopPropagation(); onMinimize() }}>
            <Minus size={14} />
          </button>
          <button className="p-1 hover:bg-white/10 rounded" aria-label="Maximize" onClick={(e) => e.stopPropagation()}>
            <Maximize2 size={14} />
          </button>
          <button className="p-1 hover:bg-white/10 rounded" aria-label="Close" onClick={(e) => { e.stopPropagation(); onClose() }}>
            <X size={14} />
          </button>
        </div>
      </div>

      <div className="h-[calc(100%-36px)] bg-background">
        {children}
      </div>

      <div
        className="absolute right-0 bottom-0 size-4 cursor-se-resize bg-transparent"
        onMouseDown={startResize}
      />
    </div>
  )
}


