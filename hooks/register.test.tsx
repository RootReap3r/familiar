import { expect, mock, test } from 'claude-code/testing'

import { ART_H, ART_W, MINI_H, MINI_W, mini, picture } from './pixels'
import { tidy } from './voice'
import { NAMES, SPRITES, WIDTH, face, whoIs } from './sprites'

const CELL = {
  plugin: 'familiar',
  component: 'BesidePrompt',
  requestId: 'familiar',
  surface: 'terminal',
  props: { maxColumns: 19, floatRows: 20, floatColumns: 60, isWorking: false, view: {} },
} as const

test('every row of every frame is exactly as wide as the cell', async () => {
  for (const name of NAMES)
    for (const frame of SPRITES[name].frames) {
      expect(frame.length).toBe(6)
      for (const row of frame) expect(row.length).toBe(WIDTH)
      expect(frame.join('').split('FFF').length).toBe(2)
    }
  for (let n = 0; n < 12; n++) for (const b of [true, false]) expect(face(n, b, !b).length).toBe(3)
})

test('the command switches who is there, and she moves', async ($, on) => {
  const clock = mock.clock(on)
  mock.store(on)
  on('command.register', () => ({ value: { command: 'familiar' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  const run = (args: string) => $.command.run({ command: 'familiar', args } as Parameters<typeof $.command.run>[0])
  const ui = await $.ui.mount(CELL)
  expect(!!(await ui.find({ type: 'Text', text: /~/ }))).toBe(true)
  for (const [name, mark] of [['demoness', /\^ ___ \^/], ['angel', /~===~/], ['priestess', /#=#=#/], ['banshee', /' ,,, '/], ['gorgon', /s~S~S/], ['Vampire', /\.\^\./], ['mermaid', /\.o\.O\.o\./], ['Tech', /#=#=#/], ['fairy', /,@,/]] as const) {
    await run(name)
    expect(!!(await ui.find({ type: 'Text', text: mark }))).toBe(true)
  }
  expect(!!(await ui.find({ type: 'Text', text: /\*  ,@,  \./ }))).toBe(true)
  await clock.advance(1000)
  expect(!!(await ui.find({ type: 'Text', text: /\.  ,@,  \*/ }))).toBe(true)
  await run('')
  expect(!!(await ui.find({ type: 'Text', text: /\^ ___ \^/ }))).toBe(true)
  await ui.unmount()
})

test('with room she is pixel art, small or big', async ($, on) => {
  mock.clock(on)
  mock.store(on)
  on('command.register', () => ({ value: { command: 'familiar' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const run = (args: string) => $.command.run({ command: 'familiar', args } as Parameters<typeof $.command.run>[0])
  const ui = await $.ui.mount({ ...CELL, props: { ...CELL.props, maxColumns: 60 } })
  expect(!!(await ui.find({ type: 'Text', text: /▀/ }))).toBe(true)
  for (const args of ['mini', 'big', 'demoness', 'angel', 'priestess', 'banshee', 'gorgon', 'vampire', 'mermaid', 'reaper', 'kitsune', 'necromancer', 'witch', 'random', 'small', 'vampire', 'priestess', 'banshee', 'gorgon', 'fairy']) {
    await run(args)
    expect(!!(await ui.find({ type: 'Text', text: /▀/ }))).toBe(true)
  }
  await run('off')
  expect(!!(await ui.find({ type: 'Text', text: /▀/ }).catch(() => undefined))).toBe(false)
  await ui.unmount()
})

test('she takes the built-in pet\'s spot, and gives it back when off', async ($, on) => {
  mock.clock(on)
  mock.store(on)
  on('command.register', () => ({ value: { command: 'familiar' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  let seen: readonly string[] = []
  on('ui.render', { component: 'BesidePromptList' }, (_, e) => {
    seen = e.props.plugins

    return { type: 'engine', ref: 0 }
  })
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const run = (args: string) => $.command.run({ command: 'familiar', args } as Parameters<typeof $.command.run>[0])
  const list = async (plugins: string[]) => {
    const ui = await $.ui.mount({ plugin: 'familiar', component: 'BesidePromptList', requestId: 'list', surface: 'terminal', props: { plugins } })
    await ui.unmount()

    return seen.join(' ')
  }
  expect(await list(['cc-plugin-buddy@builtin', 'familiar@inline', 'meter'])).toBe('familiar@inline meter')
  expect(await list(['cc-plugin-buddy@builtin', 'meter'])).toBe('cc-plugin-buddy@builtin meter')
  await run('off')
  expect(await list(['cc-plugin-buddy@builtin', 'familiar@inline'])).toBe('cc-plugin-buddy@builtin familiar@inline')
})

test('she remarks on a finished answer, at most once a minute, and not when quiet', async ($, on) => {
  const clock = mock.clock(on)
  mock.store(on)
  on('command.register', () => ({ value: { command: 'familiar' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('prompt.submit', (_, e) => ({ text: e.text }) as never)
  on('turn.complete', (_, e) => ({ text: e.answer }))
  const lines: (string | undefined)[] = []
  on('ui.status', (_, e) => {
    lines.push((e as { text?: string }).text)

    return { value: undefined } as never
  })
  const asked: { model: string; prompt: unknown; system?: unknown }[] = []
  on('model.complete', (_, e) => {
    asked.push(e as never)

    return { value: { isAnswered: true, text: `"Ooh, remark\n${asked.length}!"` } } as never
  })
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  await clock.advance(120_000)
  const run = (args: string) => $.command.run({ command: 'familiar', args } as Parameters<typeof $.command.run>[0])
  const done = async (more = {}) => {
    await $.turn.complete({ answer: 'I fixed the bug.', durationMs: 1, isAborted: false, turnId: 't', reason: 'answer', ...more } as Parameters<typeof $.turn.complete>[0])
    await clock.advance(1)
  }
  const ui = await $.ui.mount({ ...CELL, props: { ...CELL.props, maxColumns: 60 } })
  await done()
  expect(asked.length).toBe(0) // off until asked for
  await run('talk')
  await done({ agentId: 'a1' })
  await done({ reason: 'aborted' })
  expect(asked.length).toBe(0)
  await done()
  expect(asked.length).toBe(1)
  expect(asked[0]!.model.includes('haiku')).toBe(true)
  expect(JSON.stringify(asked[0]!.prompt).includes('I fixed the bug.')).toBe(true)
  expect(lines[lines.length - 1]).toBe('Fairy: “Ooh, remark 1!”')
  expect(!!(await ui.find({ type: 'Text', text: /remark/ }).catch(() => undefined))).toBe(false) // never over the chat
  await done()
  expect(asked.length).toBe(1)
  await clock.advance(25_000)
  expect(lines[lines.length - 1]).toBe(undefined)
  await clock.advance(60_000)
  await run('quiet')
  await done()
  expect(asked.length).toBe(1)
  await run('talk')
  await done()
  expect(asked.length).toBe(2)
  await ui.unmount()
})

test('left alone she dozes off and stops redrawing, and a prompt wakes her', async ($, on) => {
  const clock = mock.clock(on)
  mock.store(on)
  on('command.register', () => ({ value: { command: 'familiar' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('prompt.submit', (_, e) => ({ text: e.text }) as never)
  on('turn.complete', (_, e) => ({ text: e.answer }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const ui = await $.ui.mount(CELL)
  const sees = async (text: RegExp) => !!(await ui.find({ type: 'Text', text }).catch(() => undefined))
  await clock.advance(310_000)
  for (let i = 0; i < 4; i++) {
    expect(await sees(/-\.-/)).toBe(true) // asleep, and in the same pose each second
    expect(await sees(/\*  ,@,  \./)).toBe(false)
    await clock.advance(1000)
  }
  await $.prompt.submit({ text: 'hello' } as Parameters<typeof $.prompt.submit>[0])
  await clock.advance(1000)
  expect(await sees(/-\.-/)).toBe(false)
  await clock.advance(900_000) // a long answer: she stays up for it
  const seen = [await sees(/\*  ,@,  \./)]
  await clock.advance(1000)
  seen.push(await sees(/\*  ,@,  \./))
  expect(seen.includes(true) && seen.includes(false)).toBe(true)
  await ui.unmount()
})

test('a remark is tidied', async () => {
  expect(tidy(' "Hi\u001b[2J there" ')).toBe('Hi [2J there')
  expect(tidy('word '.repeat(60)).length <= 90).toBe(true)
})

test('the mini one is a full picture in every pose', async () => {
  for (const name of NAMES) for (const face of ['open', 'closed', 'happy']) for (const flap of [0, 1]) {
    const px = mini(name, { face, flap }) as (string | null)[][]
    expect(px.length).toBe(MINI_H)
    const full = picture(name, { face, flap }) as (string | null)[][]
    expect(full.length).toBe(ART_H)
    for (const row of full) expect(row.length === ART_W && row.every(c => c === null || /^#[0-9a-f]{6}$/.test(c))).toBe(true)
    for (const row of px) {
      expect(row.length).toBe(MINI_W)
      expect(row.every(c => c === null || /^#[0-9a-f]{6}$/.test(c))).toBe(true)
    }
  }
})

test('nicknames and short forms find the right one', async () => {
  for (const [word, name] of [['Tech', 'priestess'], ['tech-priestess', 'priestess'], ['VAMP', 'vampire'], ['gor', 'gorgon'], ['demon', 'demoness'], ['ghost', 'banshee'], ['medusa', 'gorgon'], ['ang', 'angel'], ['mer', 'mermaid'], ['siren', 'mermaid'], ['grim', 'reaper'], ['fox', 'kitsune'], ['necro', 'necromancer'], ['cat', 'witch']] as const) expect(whoIs(word)).toBe(name)
  for (const word of ['', 'a', 'xyz', 'constructor', 'toString', 'offf']) expect(whoIs(word)).toBe(undefined)
})
