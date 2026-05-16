import { defineConfig } from 'vite'
import react from '@vitejs/react-refresh' // atau plugin react standar Anda

export default defineConfig({
  plugins: [react()],
  base: '/cv/', // Sesuai dengan nama repo di GitHub
})
