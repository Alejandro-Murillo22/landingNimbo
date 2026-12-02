export interface ToolMedia { mp4: string; poster?: string; aspectRatio?: number }
export interface Tool { id: string; label: string; title: string; description: string; media?: ToolMedia }
