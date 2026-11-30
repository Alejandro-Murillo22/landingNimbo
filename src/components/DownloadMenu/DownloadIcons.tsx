import type { DownloadPlatformId } from './download.config'

// Original local vector drawings. SPDX-License-Identifier: MIT (see icons.LICENSE).
export function PlatformIcon({ platform }: { platform: DownloadPlatformId }) {
  return (
    <svg width="24" height="24" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" focusable="false">
      {platform === 'windows' && (
        <path d="M3 6.5 14 5v10H3Zm13-1.8L29 3v12H16ZM3 17h11v10L3 25.5Zm13 0h13v12l-13-1.7Z" />
      )}
      {platform === 'macos' && (
        <>
          <path d="M16.3 8.3c-.3-3 2.5-5.8 5.4-6.3.3 3-2.2 5.9-5.4 6.3ZM21.8 16.7c0-2.4 1.4-3.8 3.2-4.8-1.1-1.8-2.9-2.7-5-2.7-1.8 0-2.8.9-4.1.9-1.3 0-2.5-.9-4.1-.9-3.6 0-6.2 3-6.2 7.1 0 2.9 1 5.9 2.5 8.2 1.3 2 2.5 3.4 4 3.4 1.4 0 2-.7 3.8-.7s2.3.7 3.8.7c1.6 0 2.7-1.4 4-3.3a18 18 0 0 0 2.1-4.2c-2.4-.8-4-2.1-4-3.7Z" />
        </>
      )}
      {platform === 'linux' && (
        <>
          <path fillRule="evenodd" d="M16 2c-4.1 0-6.2 3.6-6.2 7.8 0 2.2-.7 3.5-2.3 5.9-1.5 2.2-2.4 4.3-2.1 6.4.1.7.4 1.3.9 1.8l-3.4 2.4c-.9.7-.5 2.1.6 2.3l7.1 1.3c1.4.3 2.5-.4 3.1-1.3h4.6c.6.9 1.7 1.6 3.1 1.3l7.1-1.3c1.1-.2 1.5-1.6.6-2.3l-3.4-2.4c.5-.5.8-1.1.9-1.8.3-2.1-.6-4.2-2.1-6.4-1.6-2.4-2.3-3.7-2.3-5.9C22.2 5.6 20.1 2 16 2Zm-4 12.8c-1.5 1.8-2.5 4.3-2.5 6.5 0 3.2 2.9 5.2 6.5 5.2s6.5-2 6.5-5.2c0-2.2-1-4.7-2.5-6.5-1.2.8-2.6 1.2-4 1.2s-2.8-.4-4-1.2Zm-.8-5.2a1.6 2.2 0 1 0 3.2 0 1.6 2.2 0 1 0-3.2 0Zm6.4 0a1.6 2.2 0 1 0 3.2 0 1.6 2.2 0 1 0-3.2 0Zm-5.3 2.6L16 10.4l3.7 1.8L16 14.6Z" />
          <ellipse cx="13.1" cy="9.9" rx="0.65" ry="1" />
          <ellipse cx="18.9" cy="9.9" rx="0.65" ry="1" />
        </>
      )}
    </svg>
  )
}

export function ChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
      <path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M8 2v8m-3-3 3 3 3-3M3 11v3h10v-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ShieldIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M8 1.5 13.5 4v4c0 3-2.6 5.2-5.5 6.5C5.1 13.2 2.5 11 2.5 8V4L8 1.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="m5.5 8 1.7 1.7 3.3-3.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
