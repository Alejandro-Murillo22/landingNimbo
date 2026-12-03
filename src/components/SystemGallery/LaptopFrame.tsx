import type { ReactNode } from 'react'

export function LaptopFrame({ children }: { children: ReactNode }) {
  return <div className="laptop">
    <div className="pc-lid">
      <span className="pc-camera" aria-hidden="true" />
      {children}
    </div>
    <div className="pc-hinge" aria-hidden="true" />
    <div className="pc-deck" aria-hidden="true">
      <span className="pc-keyboard" />
      <span className="pc-trackpad" />
    </div>
    <div className="pc-lip" aria-hidden="true"><span /></div>
  </div>
}
