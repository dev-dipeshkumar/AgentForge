import '@testing-library/jest-dom'

// Framer Motion (used by hero-section) instantiates an IntersectionObserver
// on mount. jsdom doesn't ship one, so we polyfill it before any test imports
// land a component that uses framer-motion.
if (typeof globalThis.IntersectionObserver === 'undefined') {
  class MockIntersectionObserver {
    readonly root: Element | null = null
    readonly rootMargin = ''
    readonly thresholds: ReadonlyArray<number> = []
    observe() { /* noop */ }
    unobserve() { /* noop */ }
    disconnect() { /* noop */ }
    takeRecords(): IntersectionObserverEntry[] { return [] }
  }
  ;(globalThis as unknown as { IntersectionObserver: typeof MockIntersectionObserver }).IntersectionObserver =
    MockIntersectionObserver
}

// crypto.randomUUID is used by recent framer-motion paths and is missing in
// some jsdom builds.
if (typeof globalThis.crypto === 'undefined') {
  ;(globalThis as unknown as { crypto: Crypto }).crypto = {} as Crypto
}
const g = globalThis as unknown as { crypto?: Crypto }
if (g.crypto && typeof g.crypto.randomUUID !== 'function') {
  g.crypto.randomUUID = (() => {
    let n = 0
    return () => `00000000-0000-4000-8000-${(++n).toString(16).padStart(12, '0')}`
  })()
}

// ResizeObserver is also used by framer-motion's viewport feature.
if (typeof globalThis.ResizeObserver === 'undefined') {
  class MockResizeObserver {
    observe() { /* noop */ }
    unobserve() { /* noop */ }
    disconnect() { /* noop */ }
  }
  ;(globalThis as unknown as { ResizeObserver: typeof MockResizeObserver }).ResizeObserver =
    MockResizeObserver
}
