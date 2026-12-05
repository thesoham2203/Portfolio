module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        brine: '#0C1A2B',
        indigo: '#2A3A66',
        peach: '#F6B38A',
        tidewater: '#1F6F78',
        'tidewater-ink': '#184F56',
        seaglass: '#CFE6E1',
        'ink-light': '#E8F1EF',
        lantern: '#FFC24B',
        storm: '#3A4558'
      },
      fontFamily: {
        display: ['Gloock', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk Variable"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      }
    }
  },
  plugins: []
}
