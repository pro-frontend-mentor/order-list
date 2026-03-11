import '@testing-library/jest-dom/vitest'
import {vi} from 'vitest'

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(), // deprecated
        removeListener: vi.fn(), // deprecated
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
    })),
})

// eslint-disable-next-line no-undef
global.ResizeObserver = class ResizeObserver {
    constructor(cb) {
        this.cb = cb
    }

    observe() {
        // noop
    }

    unobserve() {
        // noop
    }

    disconnect() {
        // noop
    }
}
Element.prototype.scrollIntoView = vi.fn()