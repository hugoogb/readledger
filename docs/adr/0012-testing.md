# 0012. Testing

Status: accepted

### next/font is stubbed in unit tests

Where: `__tests__/lib/viewport.test.ts`

`next/font/google` and `next/font/local` only work inside the Next.js build, so tests that import `app/layout` mock both to read its exports.

### The test timeout allows for a busy machine

Where: `vitest.config.ts` (`testTimeout`)

Component tests need about 100 ms of CPU, half of it jsdom's one-off setup on the first `getByRole` in a file. With other sessions using every core, that passed Vitest's default 5 seconds of wall-clock time. A timed-out test also keeps running, so its late clicks made the next test in the file fail with a wrong value. The limit is 30 seconds: it only has to stop a hung test, not measure speed. Tests are never retried.
