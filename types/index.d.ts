export type Who = 'fairy' | 'demoness' | 'angel' | 'priestess' | 'banshee' | 'gorgon' | 'vampire' | 'mermaid' | 'reaper' | 'kitsune' | 'necromancer' | 'witch'

declare module 'claude-code' {
  interface PluginState {
    familiar: { who: Who | 'off'; tick: number; happyUntil: number; size: 'big' | 'small' | 'mini'; isQuiet: boolean; says: string; saysUntil: number; isAsleep: boolean }
  }
}
