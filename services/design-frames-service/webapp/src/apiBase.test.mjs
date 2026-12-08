import assert from 'node:assert/strict'
import { test } from 'node:test'
import { resolveApiBase } from './api.ts'

test('portal mount: page route /app/fuzex, module served from /apps/fuzex/ -> host proxy', () => {
  assert.equal(
    resolveApiBase(undefined, 'https://app.fuzefront.com/apps/fuzex/__federation_expose_DesignFramesApp-abc.js', '/app/fuzex'),
    '/api/v1/fuzex',
  )
})

test('page opened directly under /apps/fuzex/ still uses the host proxy', () => {
  assert.equal(resolveApiBase(undefined, 'file:///build/api.ts', '/apps/fuzex/'), '/api/v1/fuzex')
})

test('standalone origin (neither module nor page under /apps/fuzex/) uses same-origin /api', () => {
  assert.equal(resolveApiBase(undefined, 'https://fuzex.example/assets/api.js', '/'), '')
})

test('an explicit window override wins, including an empty string', () => {
  assert.equal(resolveApiBase('/custom', 'https://app.fuzefront.com/apps/fuzex/x.js', '/app/fuzex'), '/custom')
  assert.equal(resolveApiBase('', 'https://app.fuzefront.com/apps/fuzex/x.js', '/app/fuzex'), '')
})

test('an unparseable module URL falls back to the page path', () => {
  assert.equal(resolveApiBase(undefined, 'not a url', '/app/fuzex'), '')
  assert.equal(resolveApiBase(undefined, 'not a url', '/apps/fuzex/x'), '/api/v1/fuzex')
})
