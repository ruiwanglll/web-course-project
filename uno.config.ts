import { defineConfig, presetUno } from 'unocss'

export default defineConfig({
  presets: [presetUno()],
  theme: {
    colors: {
      main: { DEFAULT: '#ffffff', dark: '#111111' },
      bg: { DEFAULT: '#f5f5f5', dark: '#000000' },
      text: { DEFAULT: '#222222', dark: '#ffffff' },
      primary: { red: '#ef4444', blue: '#3b82f6', green: '#22c55e' }
    }
  }
})