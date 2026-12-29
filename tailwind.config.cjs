module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        ground: 'var(--bg-ground)',
        surface: 'var(--bg-surface)',
        subtle: 'var(--bg-subtle)',
        ink: 'var(--ink-primary)',
        muted: 'var(--ink-muted)',
        rule: 'var(--rule)',
        accent: 'var(--accent)',
        'accent-ink': 'var(--accent-ink)',
        'accent-wash': 'var(--accent-wash)',
        warn: 'var(--warn)',
        'warn-wash': 'var(--warn-wash)',
        diffbad: 'var(--diff-bad)',
        'diffbad-wash': 'var(--diff-bad-wash)',
        diffgood: 'var(--diff-good)',
        'diffgood-wash': 'var(--diff-good-wash)',
        // Back-compat aliases for static /resume or shared helpers
        paper: 'var(--bg-ground)',
        bench: 'var(--bg-surface)',
        slate: 'var(--ink-muted)',
        line: 'var(--rule)',
        cobalt: 'var(--accent)',
        'cobalt-deep': 'var(--accent)',
        'cobalt-wash': 'var(--accent-wash)',
        verified: 'var(--diff-good)',
        'verified-wash': 'var(--diff-good-wash)',
        amber: 'var(--warn)',
        'amber-wash': 'var(--warn-wash)',
        crimson: 'var(--diff-bad)',
        'crimson-wash': 'var(--diff-bad-wash)'
      },
      fontFamily: {
        display: ['"Hanken Grotesk Variable"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['"Hanken Grotesk Variable"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      }
    }
  },
  plugins: []
}
