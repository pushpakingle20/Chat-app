import { defineConfig, presetUno, presetIcons, presetAttributify } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
      cdn: 'https://esm.sh/'
    })
  ],
  theme: {
    colors: {
      primary: '#6366f1',
      dark: '#0f172a'
    }
  },
  shortcuts: {
    'glass': 'bg-slate-900/80 backdrop-blur-10 border border-slate-700/50',
    'btn-primary': 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 font-semibold transition transform hover:scale-105 shadow-lg',
    'input-base': 'p-3 rounded-lg bg-slate-700 border border-slate-600 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition',
  },
  rules: [
    ['glass', { 
      'background': 'rgba(15, 23, 42, 0.8)', 
      'backdrop-filter': 'blur(10px)', 
      'border': '1px solid rgba(148, 163, 184, 0.1)' 
    }]
  ]
})

