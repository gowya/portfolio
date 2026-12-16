import type { ReactNode } from 'react'

// Frames a word like a selected layer in Figma, with its four corner handles
const HANDLES = ['-top-1 -left-1', '-top-1 -right-1', '-bottom-1 -left-1', '-bottom-1 -right-1']

export default function SelectionFrame({ children }: { children: ReactNode }) {
  return (
    // em padding: the frame follows the size of the text it surrounds
    <span className="relative inline-block px-[0.15em]">
      <span aria-hidden="true" className="selection-frame absolute inset-0 border border-accent bg-accent/15">
        {HANDLES.map((position) => (
          <span key={position} className={`absolute w-2 h-2 border border-accent bg-bg ${position}`} />
        ))}
      </span>
      <span className="relative">{children}</span>
    </span>
  )
}
