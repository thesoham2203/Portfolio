import assert from 'node:assert/strict'
import test from 'node:test'
import handler from '../api/log.js'

async function withGroqMock({ model, status = 200, requestId = 'groq-request-123' }, run) {
  const previousApiKey = process.env.GROQ_API_KEY
  const previousModel = process.env.GROQ_MODEL
  const previousFetch = globalThis.fetch
  const previousConsoleError = console.error
  const requests = []
  const diagnostics = []

  process.env.GROQ_API_KEY = 'test-groq-key'
  if (model === undefined) delete process.env.GROQ_MODEL
  else process.env.GROQ_MODEL = model

  globalThis.fetch = async (url, options) => {
    requests.push({ url, options, body: JSON.parse(options.body) })
    return Response.json(
      status === 200
        ? { choices: [{ message: { content: 'PolicyVault is a zero-persistence data gateway.' } }] }
        : { error: { message: 'private upstream detail that must not reach logs or visitors' } },
      { status, headers: { 'x-request-id': requestId } }
    )
  }
  console.error = (...args) => diagnostics.push(args)

  try {
    return await run({ requests, diagnostics })
  } finally {
    globalThis.fetch = previousFetch
    console.error = previousConsoleError
    if (previousApiKey === undefined) delete process.env.GROQ_API_KEY
    else process.env.GROQ_API_KEY = previousApiKey
    if (previousModel === undefined) delete process.env.GROQ_MODEL
    else process.env.GROQ_MODEL = previousModel
  }
}

function createRequest() {
  return new Request('https://portfolio.example/api/log', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: [{ role: 'user', content: 'What is PolicyVault?' }] })
  })
}

test('uses the supported default model and keeps the successful response contract', async () => {
  await withGroqMock({}, async ({ requests }) => {
    const response = await handler(createRequest())
    assert.equal(requests[0].body.model, 'openai/gpt-oss-20b')
    assert.deepEqual(await response.json(), {
      reply: 'PolicyVault is a zero-persistence data gateway.',
      model: 'openai/gpt-oss-20b'
    })
  })
})

test('honors an explicit GROQ_MODEL override', async () => {
  await withGroqMock({ model: 'groq/custom-model' }, async ({ requests }) => {
    await handler(createRequest())
    assert.equal(requests[0].body.model, 'groq/custom-model')
  })
})

test('returns actionable safe messages for common Groq failures', async () => {
  const cases = [
    [401, 'The AI service credentials need attention. Please try again later.'],
    [403, 'The AI service credentials need attention. Please try again later.'],
    [400, 'The AI service rejected the configured model or request. Please try again later.'],
    [404, 'The configured AI model is unavailable. Please try again later.'],
    [429, 'The AI service is busy right now. Please try again shortly.'],
    [503, 'The AI service is temporarily unavailable. Please try again shortly.']
  ]

  for (const [status, error] of cases) {
    await withGroqMock({ status }, async () => {
      const response = await handler(createRequest())
      assert.equal(response.status, 502)
      assert.deepEqual(await response.json(), { error })
    })
  }
})

test('logs only provider status and request ID on upstream rejection', async () => {
  await withGroqMock({ status: 404 }, async ({ diagnostics }) => {
    await handler(createRequest())
    assert.deepEqual(diagnostics, [
      ['Groq chat completion failed', { status: 404, requestId: 'groq-request-123' }]
    ])
    assert.doesNotMatch(JSON.stringify(diagnostics), /PolicyVault|private upstream detail|test-groq-key/)
  })
})
