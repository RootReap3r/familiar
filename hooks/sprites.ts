import type { Who } from '../types'

// Two frames each, wings up and wings down: 6 rows of 13 columns. "FFF" is the face.
export type Sprite = { frames: readonly (readonly string[])[]; top: string; body: string; wings: string; hello: string }

export const WIDTH = 13
export const NAMES: readonly Who[] = ['fairy', 'demoness', 'angel', 'priestess', 'banshee', 'gorgon', 'vampire', 'mermaid']

export const TITLES: Record<Who, string> = {
  fairy: 'Fairy', demoness: 'Demoness', angel: 'Angel', priestess: 'Machine priestess', banshee: 'Banshee', gorgon: 'Gorgon', vampire: 'Vampire queen', mermaid: 'Mermaid',
}

export const SPRITES: Record<Who, Sprite> = {
  fairy: {
    top: '#ffd75f',
    body: '#3fb3ad',
    wings: '#87d7ff',
    hello: 'The thorn-crowned fairy raises her spear.',
    frames: [
      ['  *  ,@,  .  ', ' __ (FFF) __ ', '(  \\/|~|\\/  )', ' >__)|_|(__< ', '(__//___\\\\__)', '     " "     '],
      ['  .  ,@,  *  ', ' _  (FFF)  _ ', '( \\_/|~|\\_/ )', ' \\__)|_|(__/ ', ' (_//___\\\\_) ', '     " "     '],
    ],
  },
  demoness: {
    top: '#ff5f5f',
    body: '#c08a3a',
    wings: '#af5fff',
    hello: 'The demoness shoulders her axe.',
    frames: [
      ['   ^ ___ ^   ', ' /\\ {FFF} /\\ ', '<  \\{|v|}/  >', ' \\/\\ )_( /\\/ ', '    /___\\_   ', '     " " \\_/>'],
      ['   ^ ___ ^   ', ' _  {FFF}  _ ', '/ \\_{|v|}_/ \\', '\\/\\  )_(  /\\/', '    /___\\_   ', '     " " \\_/^'],
    ],
  },
  angel: {
    top: '#ffd75f',
    body: '#e0b040',
    wings: '#afd7ff',
    hello: 'The angel lands, sword drawn.',
    frames: [
      ['    ~===~    ', '  _ (FFF) _  ', ' / \\/|+|\\/ \\ ', '/ //|   |\\\\ \\', '\\/  /___\\  \\/', '     " "     '],
      ['    ~===~    ', '    (FFF)    ', ' .-\\/|+|\\/-. ', '/ /_|   |_\\ \\', '\\/  /___\\  \\/', '     " "     '],
    ],
  },
  priestess: {
    top: "#b98a3e",
    body: "#cf3f43",
    wings: "#98a3b0",
    hello: "The machine priestess hums a hymn to your machine.",
    frames: [
      ["   #=#=#=#   ", " v_ (FFF) _v ", "  \\_/|#|\\_/  ", " v_/ |_| \\_v ", "    /___\\    ", "     \" \"     "],
      ["   =#=#=#=   ", "v_  (FFF)  _v", "  \\_/|#|\\_/  ", "v__/ |_| \\__v", "    /___\\    ", "     \" \"     "],
    ],
  },
  banshee: {
    top: "#cfe6f5",
    body: "#6f97c4",
    wings: "#456893",
    hello: "A cold wind. The banshee has arrived.",
    frames: [
      ["   ' ,,, '   ", " ~~ (FFF) ~~ ", "~~~\\/| |\\/~~~", " ~~  |_|  ~~ ", "    /~~~\\    ", "    ' ' '    "],
      ["   , ''' ,   ", "~~  (FFF)  ~~", " ~~\\/| |\\/~~ ", "~~   |_|   ~~", "    /~~~\\    ", "   ' ' ' '   "],
    ],
  },
  gorgon: {
    top: "#7cc95a",
    body: "#46a04b",
    wings: "#9ada6a",
    hello: "The gorgon looks you over. You are not stone. Yet.",
    frames: [
      ["  s~S~S~S~s  ", " S~ (FFF) ~S ", "  s\\/|v|\\/s  ", " S~  )_(  ~S ", "    /___\\    ", "     \" \"     "],
      ["  ~S~s~S~S~  ", " ~S (FFF) S~ ", "  S\\/|v|\\/S  ", " ~s  )_(  s~ ", "    /___\\    ", "     \" \"     "],
    ],
  },
  vampire: {
    top: '#d8dbe6',
    body: '#c22a48',
    wings: '#94162c',
    hello: 'The vampire queen lowers her cape. Good evening.',
    frames: [
      ["  v  .^.  v  ", " /\\ (FFF) /\\ ", " | \\/|v|\\/ | ", " |  )|_|(  | ", " \\_ /___\\ _/ ", "     \" \"     "],
      [" v   .^.   v ", " /\\ (FFF) /\\ ", " | \\/|v|\\/ | ", "/   )|_|(   \\", "\\__ /___\\ __/", "     \" \"     "],
    ],
  },
  mermaid: {
    top: '#e6c068',
    body: '#f0705a',
    wings: '#1f9fae',
    hello: 'A splash, a glint of pearl. The mermaid surfaces.',
    frames: [
      ['   .o.O.o.   ', '   ~(FFF)~ | ', ' ~~\\/|o|\\/~| ', 'v v  )_(   | ', '\\Y__/vv/     ', ' \\____/  ~ ~ '],
      ['   .o.O.o.   ', ' ~  (FFF) ~| ', '  ~\\/|o|\\/~| ', '     )_(   | ', 'v v_/vv/     ', '\\Y____/ ~ ~  '],
    ],
  },
}

// Other words for them; the start of a name works too.
const NICKNAMES: Record<string, Who> = {
  tech: 'priestess', techpriestess: 'priestess', machine: 'priestess',
  vamp: 'vampire', dracula: 'vampire', ghost: 'banshee', medusa: 'gorgon', snake: 'gorgon', snakes: 'gorgon',
  demon: 'demoness', devil: 'demoness', fae: 'fairy', siren: 'mermaid', fish: 'mermaid',
}

export function whoIs(asked: string): Who | undefined {
  const word = asked.toLowerCase().replace(/[^a-z]/g, '')
  const known = NAMES.find(name => name === word) ?? (Object.hasOwn(NICKNAMES, word) ? NICKNAMES[word] : undefined)
  if (known || word.length < 3) return known
  const starts = NAMES.filter(name => name.startsWith(word))
  return starts.length === 1 ? starts[0] : undefined
}

export function face(tick: number, isWorking: boolean, isHappy: boolean): string {
  if (isHappy) return '^o^'
  if (isWorking) return tick % 4 < 2 ? '*.*' : '^.^'
  return tick % 6 === 5 ? '-.-' : 'o.o'
}
