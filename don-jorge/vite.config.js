import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' permite publicar em qualquer pasta de uma hospedagem estática
export default defineConfig({ base: './', plugins: [react()] })
