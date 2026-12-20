// The pull request template (.github/pull_request_template.md): its sections, in the order the course teaches them.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const TEMPLATE = readFileSync(new URL('../../.github/pull_request_template.md', import.meta.url), 'utf8')

describe('the pull request template', () => {
  it('has the sections in order, with the user checklist (never "visitor")', () => {
    const headings = TEMPLATE.split(/\r?\n/).filter((line) => line.startsWith('## '))
    expect(headings).toEqual([
      '## What and why',
      '## How to check it',
      '## Screenshots',
      '## User checklist',
      '## Why this removes or renames',
    ])
    for (const item of ['headings tell the story', 'keyboard', 'visible|see where the focus', 'narrow width', 'alt text', 'label', 'promises nothing it cannot keep']) {
      expect(TEMPLATE).toMatch(new RegExp(`- \\[ \\] .*(${item})`, 'i'))
    }
    expect(TEMPLATE).not.toMatch(/visitor/i)
  })
})
