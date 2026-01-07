import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'SlotKitReact',
      fileName: 'index',
      formats: ['es']
    },
    rollupOptions: {
      external: (id) => {
        const externals = ['react', 'react-dom', '@slotkitjs/core']
        return externals.some((dep) => id === dep || id.startsWith(`${dep}/`))
      },
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]'
      }
    },
    sourcemap: true,
    minify: false
  }
})

