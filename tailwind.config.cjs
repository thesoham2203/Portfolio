module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        ground: 'var(--bg-ground)',
        sheet: 'var(--bg-sheet)',
        surface: 'var(--bg-sheet)',
        subtle: 'var(--bg-subtle)',
        ink: 'var(--ink-primary)',
        muted: 'var(--ink-muted)',
        rule: 'var(--rule)',
        accent: 'var(--accent)',
        'accent-ink': 'var(--accent-ink)',
        'accent-wash': 'var(--accent-wash)',
        seal: 'var(--seal)',
        'seal-wash': 'var(--seal-wash)',
        warn: 'var(--seal)',
        'warn-wash': 'var(--seal-wash)',
        diffbad: 'var(--diff-bad)',
        'diffbad-wash': 'var(--diff-bad-wash)',
        diffgood: 'var(--diff-good)',
        'diffgood-wash': 'var(--diff-good-wash)',
        // Back-compat aliases for static /resume or shared helpers
        paper: 'var(--bg-ground)',
        bench: 'var(--bg-sheet)',
        slate: 'var(--ink-muted)',
        line: 'var(--rule)',
        cobalt: 'var(--accent)',
        'cobalt-deep': 'var(--accent)',
        'cobalt-wash': 'var(--accent-wash)',
        verified: 'var(--diff-good)',
        'verified-wash': 'var(--diff-good-wash)',
        amber: 'var(--seal)',
        'amber-wash': 'var(--seal-wash)',
        crimson: 'var(--diff-bad)',
        'crimson-wash': 'var(--diff-bad-wash)'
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
