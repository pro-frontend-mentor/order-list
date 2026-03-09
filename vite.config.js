import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: ['./src/setupTests.js'],
        include: ['tests/unit/**/*.{test,spec}.{js,jsx,ts,tsx}',
            'tests/unit/**/*.integration.{js,jsx,ts,tsx}'],
        css: true,
        coverage: {
            provider: 'v8'
        }
    },
})
