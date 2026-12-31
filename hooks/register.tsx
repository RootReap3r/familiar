import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Who } from '../types'
import { ART_W, MINI_H, MINI_W, mini, picture } from './pixels'
import { GAP_MS, SHOWN_S, ask, system, tidy } from './voice'
import { NAMES, SPRITES, TITLES, WIDTH, face, whoIs } from './sprites'

const who = atom({ plugin: 'familiar', key: 'who' } as const, 'fairy')
const tick = atom({ plugin: 'familiar', key: 'tick' } as const, 0)
const happyUntil = atom({ plugin: 'familiar', key: 'happyUntil' } as const, 0)

const size = atom({ plugin: 'familiar', key: 'size' } as const, 'mini')
const isQuiet = atom({ plugin: 'familiar', key: 'isQuiet' } as const, true)
const says = atom({ plugin: 'familiar', key: 'says' } as const, '')
const saysUntil = atom({ plugin: 'familiar', key: 'saysUntil' } as const, 0)
const isAsleep = atom({ plugin: 'familiar', key: 'isAsleep' } as const, false)

const NAP_S = 300 // this long with nothing going on and she dozes off: no more redraws

type Run = { up: string | null; low: string | null; n: number }
// Two pixels to a character; neighbours that look the same are drawn as one piece.
function runs(up: (string | null)[], low: (string | null)[]): Run[] {
  const out: Run[] = []
  up.forEach((u, x) => {
    const l = low[x] ?? null, last = out[out.length - 1]
    if (last && last.up === u && last.low === l) last.n += 1
    else out.push({ up: u, low: l, n: 1 })
  })
  return out
}

// Each pose is worked out once and kept.
const poses = new Map<string, Run[][]>()
function pose(name: Who, isMini: boolean, look: { flap: number; face: string }): Run[][] {
  const key = `${name}/${isMini}/${look.flap}/${look.face}`
  let rows = poses.get(key)
  if (!rows) {
    const px = (isMini ? mini(name, look) : picture(name, look)) as (string | null)[][]
    rows = Array.from({ length: px.length / 2 }, (_, y) => runs(px[y * 2]!, px[y * 2 + 1]!))
    poses.set(key, rows)
  }
  return rows
}

type Speaker = Parameters<typeof update>[0] & { ui: { status: (text: string | undefined) => void } }
async function hush($: Speaker) {
  await update($, says, () => '')
  $.ui.status(undefined)
}

let quietFor = 0
let isBusy = false
let isNapping = false
async function wake($: Speaker) {
  quietFor = 0
  if (!isNapping) return
  isNapping = false
  await update($, isAsleep, () => false)
}

const isWho = (value: unknown): value is Who => NAMES.some(name => name === value)

export const register: Register = on => {
  let lastPrompt = ''
  let spokeAt = 0

  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'familiar',
      description: 'Your little companion: fairy, demoness, angel, tech, banshee, gorgon, vampire, mermaid, reaper, kitsune, necromancer, witch, random, talk, quiet, big, small, mini, or off',
      argumentHint: '[fairy|demoness|angel|tech|banshee|gorgon|vampire|mermaid|reaper|kitsune|necromancer|witch|random|talk|quiet|big|small|mini|off]',
    })
    const kept = await $.store.get('who')
    if (isWho(kept) || kept === 'off') await update($, who, () => kept)
    const keptSize = await $.store.get('size')
    if (keptSize === 'big' || keptSize === 'small' || keptSize === 'mini') await update($, size, () => keptSize)
    // Remarks are off until asked for; whoever had her before that was so keeps them.
    let quiet = await $.store.get('isQuiet')
    if (typeof quiet !== 'boolean') await $.store.set('isQuiet', (quiet = kept === undefined))
    await update($, isQuiet, () => quiet === true)
    await update($, isAsleep, () => false)
    $.clock.every(1000, async () => {
      if (isNapping) return
      quietFor = isBusy ? 0 : quietFor + 1
      if (quietFor >= NAP_S && (await read($, says)) === '') {
        isNapping = true
        await update($, isAsleep, () => true)

        return
      }
      if ((await read($, who)) !== 'off') await update($, tick, n => n + 1)
      if ((await read($, says)) !== '' && (await read($, tick)) >= (await read($, saysUntil))) await hush($)
    })

    return next(e)
  })

  // No name: on to the next one.
  on('command.run', { command: 'familiar' }, async ($, e) => {
    const asked = String(e.args ?? '').trim().toLowerCase()
    await wake($)
    if (asked === 'big' || asked === 'small' || asked === 'mini') {
      await update($, size, () => asked)
      await $.store.set('size', asked)

      return { text: asked === 'big' ? 'Here she is, head to toe.' : asked === 'mini' ? 'Pocket-sized!' : 'Just peeking over the prompt.' }
    }
    if (asked === 'talk' || asked === 'quiet') {
      await update($, isQuiet, () => asked === 'quiet')
      await hush($)
      await $.store.set('isQuiet', asked === 'quiet')

      return { text: asked === 'quiet' ? 'She will keep her thoughts to herself.' : 'She will chime in now and then. Each remark is a small Haiku call on your account.' }
    }
    const now = await read($, who)
    const others = NAMES.filter(name => name !== now)
    const pick = asked === 'random' ? others[Math.floor(Math.random() * others.length)] : asked === '' ? NAMES[(NAMES.findIndex(name => name === now) + 1) % NAMES.length] : asked === 'off' ? asked : whoIs(asked)
    if (pick !== 'off' && !isWho(pick)) return { text: 'Pick one: /familiar fairy, demoness, angel, tech, banshee, gorgon, vampire, mermaid, reaper, kitsune, necromancer, witch, random, talk, quiet, big, small, mini, or off.' }
    await hush($)
    await update($, who, () => pick)
    await $.store.set('who', pick)

    return { text: pick === 'off' ? 'Your companion is resting. /familiar brings one back.' : SPRITES[pick].hello }
  })

  on('turn.complete', async ($, e, next) => {
    const now = await read($, tick)
    if (e.agentId !== undefined) return next(e)
    isBusy = false
    await wake($)
    await update($, happyUntil, () => now + 5)
    if (e.reason === 'answer' && e.answer.trim() !== '') void remark(e.answer)

    return next(e)

    // Not waited for: a slow or failed remark holds nothing up.
    async function remark(answer: string) {
      const name = await read($, who)
      const at = await $.clock.now()
      if (name === 'off' || (await read($, isQuiet)) || at - spokeAt < GAP_MS) return
      spokeAt = at
      const reply = await $.model
        .complete({ model: 'haiku', system: system(name), prompt: ask(lastPrompt, answer), maxTokens: 60, timeoutMs: 15_000 })
        .catch(() => null)
      const line = reply?.isAnswered ? tidy(reply.text) : ''
      if (line === '' || (await read($, who)) !== name || (await read($, isQuiet))) return
      const from = await read($, tick)
      await update($, says, () => line)
      await update($, saysUntil, () => from + SHOWN_S)
      // The line under the prompt is hers to use, so her words cover nothing.
      $.ui.status(`${TITLES[name]}: “${line}”`)
    }
  })

  on('prompt.submit', async ($, e, next) => {
    lastPrompt = e.text
    isBusy = true
    await wake($)

    return next(e)
  })

  // While she is out, she has the spot of the built-in pet. /familiar off gives it back.
  on('ui.render', { component: 'BesidePromptList' }, async ($, e, next) => {
    const all = e.props.plugins
    const isHere = (await read($, who)) !== 'off' && all.some(name => /^familiar\b/.test(name))
    if (!isHere) return next(e)

    return next({ ...e, props: { ...e.props, plugins: all.filter(name => !/buddy/i.test(name)) } })
  })

  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const name = await read($, who)
    if (name === 'off' || e.props.maxColumns < WIDTH) return next(e)

    const { Box, Text } = $.ui.resolve(e)
    const n = await read($, tick)
    const sprite = SPRITES[name]
    const isNap = await read($, isAsleep)
    const isHappy = !isNap && n < (await read($, happyUntil))
    // Too little room for the size picked: the mini one.
    const asked = await read($, size)
    const isMini = asked === 'mini' || e.props.maxColumns < ART_W
    const wide = isMini ? MINI_W : ART_W
    if (e.props.maxColumns >= wide) {
      const look = { flap: isNap ? 0 : n % 2, face: isNap ? 'closed' : isHappy ? 'happy' : n % 7 === 6 ? 'closed' : 'open' }
      const rows = isMini ? MINI_H / 2 : asked === 'big' ? 12 : 7

      return (
        <Box width={wide} height={1}>
          <Box position="absolute" bottom={0} right={0} width={wide} flexDirection="column">
            {pose(name, isMini, look).slice(0, rows).map(row => (
              <Text>
                {row.map(({ up, low, n: span }) =>
                  up && low ? (
                    <Text color={up} backgroundColor={low}>{'▀'.repeat(span)}</Text>
                  ) : up || low ? (
                    <Text color={(up ?? low)!}>{(up ? '▀' : '▄').repeat(span)}</Text>
                  ) : (
                    <Text>{' '.repeat(span)}</Text>
                  ),
                )}
              </Text>
            ))}
          </Box>
        </Box>
      )
    }

    // A narrow window: the little one made of letters.
    const eyes = isNap ? '-.-' : face(n, e.props.isWorking, isHappy)
    const rows = sprite.frames[n % 2]!.map(row => row.replace('FFF', eyes))

    // The cell keeps its place; she stands in it and reaches up past the prompt.
    return (
      <Box width={WIDTH} height={1}>
        <Box position="absolute" bottom={0} right={0} width={WIDTH} flexDirection="column">
          {rows.map((row, i) =>
            i === 0 ? (
              <Text color={sprite.top}>{row}</Text>
            ) : (
              <Text>
                <Text color={sprite.wings}>{row.slice(0, 4)}</Text>
                <Text color={sprite.body}>{row.slice(4, 9)}</Text>
                <Text color={sprite.wings}>{row.slice(9)}</Text>
              </Text>
            ),
          )}
        </Box>
      </Box>
    )
  })
}
