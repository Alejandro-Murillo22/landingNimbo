import type { KeyboardEvent } from 'react'

export function navigateSelector(
  event: KeyboardEvent<HTMLButtonElement>,
  ids: readonly string[],
  currentId: string,
  onSelect: (id: string) => void,
) {
  if (event.altKey || event.ctrlKey || event.metaKey) return
  const index = ids.indexOf(currentId)
  let next: number
  if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = ids.length - 1
  else if (event.key === 'ArrowRight') next = (index + 1) % ids.length
  else if (event.key === 'ArrowLeft') next = (index - 1 + ids.length) % ids.length
  else return
  event.preventDefault()
  onSelect(ids[next])
  Array.from(event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('button') ?? [])
    .find((button) => button.dataset.selectionId === ids[next])?.focus({ preventScroll: true })
}

export const toolTabId = (base: string, toolId: string) => `${base}-tool-${toolId}`
