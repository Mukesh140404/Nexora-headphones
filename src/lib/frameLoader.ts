import { NEXORA_FRAMES } from 'virtual:nexora-frames'

export interface FrameLoadProgress {
  loaded: number
  failed: number
  total: number
  ratio: number
  isComplete: boolean
}

const imageCache = new Map<string, HTMLImageElement>()
const failedSet = new Set<string>()
let preloadPromise: Promise<void> | null = null
const progressListeners = new Set<(progress: FrameLoadProgress) => void>()

let currentLoaded = 0
let currentFailed = 0

export function getFrameUrls(): readonly string[] {
  return NEXORA_FRAMES
}

export function getCachedFrame(url: string): HTMLImageElement | undefined {
  return imageCache.get(url)
}

export function isFrameFailed(url: string): boolean {
  return failedSet.has(url)
}

function getProgressSnapshot(): FrameLoadProgress {
  const total = NEXORA_FRAMES.length
  const completed = currentLoaded + currentFailed
  return {
    loaded: currentLoaded,
    failed: currentFailed,
    total,
    ratio: total > 0 ? Math.min(1, completed / total) : 1,
    isComplete: total === 0 || completed >= total,
  }
}

function notifyProgress() {
  const snapshot = getProgressSnapshot()
  progressListeners.forEach((listener) => listener(snapshot))
}

function loadSingleFrame(url: string): Promise<void> {
  if (imageCache.has(url) || failedSet.has(url)) {
    return Promise.resolve()
  }

  return new Promise((resolve) => {
    const img = new Image()
    img.decoding = 'async'

    img.onload = () => {
      imageCache.set(url, img)
      currentLoaded += 1
      notifyProgress()
      resolve()
    }

    img.onerror = () => {
      failedSet.add(url)
      currentFailed += 1
      notifyProgress()
      resolve()
    }

    img.src = url
  })
}

/**
 * Preloads the entire NEXORA frame sequence once, prioritizing the first frame
 * and loading remaining frames in controlled concurrent batches.
 */
export function preloadAllFrames(
  onProgress?: (progress: FrameLoadProgress) => void,
): Promise<void> {
  if (onProgress) {
    progressListeners.add(onProgress)
    onProgress(getProgressSnapshot())
  }

  if (preloadPromise) {
    return preloadPromise
  }

  const urls = NEXORA_FRAMES
  if (urls.length === 0) {
    preloadPromise = Promise.resolve()
    return preloadPromise
  }

  preloadPromise = (async () => {
    // Load first frame immediately so hero & initial state can render right away
    await loadSingleFrame(urls[0])

    const remaining = urls.slice(1)
    const concurrency = 8
    let cursor = 0

    async function worker() {
      while (cursor < remaining.length) {
        const index = cursor
        cursor += 1
        await loadSingleFrame(remaining[index])
      }
    }

    const workers = Array.from(
      { length: Math.min(concurrency, remaining.length) },
      () => worker(),
    )
    await Promise.all(workers)
  })()

  return preloadPromise
}

export function unsubscribeProgress(
  onProgress: (progress: FrameLoadProgress) => void,
) {
  progressListeners.delete(onProgress)
}

/**
 * Finds the requested loaded image or falls back to the nearest loaded frame
 * so rendering never flashes blank if a frame failed or is still decoding.
 */
export function resolveDrawableFrame(index: number): HTMLImageElement | null {
  const urls = NEXORA_FRAMES
  if (urls.length === 0) return null

  const clamped = Math.max(0, Math.min(urls.length - 1, index))
  const direct = imageCache.get(urls[clamped])
  if (direct && direct.complete && direct.naturalWidth > 0) {
    return direct
  }

  for (let offset = 1; offset < urls.length; offset++) {
    const prev = clamped - offset
    if (prev >= 0) {
      const img = imageCache.get(urls[prev])
      if (img && img.complete && img.naturalWidth > 0) return img
    }
    const next = clamped + offset
    if (next < urls.length) {
      const img = imageCache.get(urls[next])
      if (img && img.complete && img.naturalWidth > 0) return img
    }
  }

  return null
}
