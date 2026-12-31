<div align="center">

<img src="assets/familiars.svg" alt="The twelve familiars, animated" width="656">

# familiar

**A tiny warrior woman to keep you company in [Claude Code](https://claude.com/claude-code).**

A pixel-art pet for your terminal: she stands at the bottom right, beside your prompt, flaps, blinks, and smiles when the work is done.

![License: MIT](https://img.shields.io/badge/license-MIT-e0b040) ![Twelve characters](https://img.shields.io/badge/characters-12-c22a48) ![No dependencies](https://img.shields.io/badge/dependencies-none-3fb3ad) ![Remarks off by default](https://img.shields.io/badge/remarks-off_by_default-6b4fa0)

</div>

## Summon her

Paste this into Claude Code:

```
/plugin install familiar --marketplace RootReap3r/familiar
```

Answer `y`, press Enter, and she appears. Type `/familiar` to meet the next one.

<details>
<summary>From a shell, or in the desktop app</summary>

From a shell:

```
claude plugin install familiar --marketplace RootReap3r/familiar
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `RootReap3r/familiar`, then **Add plugin**.

She shows in the terminal's fullscreen layout and in the desktop app's Code tab, where there is room for her.

</details>

## Meet them

<table>
<tr>
<td align="center" valign="top" width="25%"><img src="assets/fairy.svg" width="180" alt="Fairy"><br><b>Fairy</b><br><sub>Wild, proud and a little eerie</sub><br><br><i>“The forest spirits laugh at clocks that can't agree on the time.”</i><br><br><code>/familiar fairy</code></td>
<td align="center" valign="top" width="25%"><img src="assets/demoness.svg" width="180" alt="Demoness"><br><b>Demoness</b><br><sub>A warlord queen with dry wit</sub><br><br><i>“Clever of you to ambush the timezone bug after dark, and forty tests still stand.”</i><br><br><code>/familiar demoness</code></td>
<td align="center" valign="top" width="25%"><img src="assets/angel.svg" width="180" alt="Angel"><br><b>Angel</b><br><sub>Solemn, noble, on your side</sub><br><br><i>“Well done, steadfast one; the forty tests now stand in golden light.”</i><br><br><code>/familiar angel</code></td>
<td align="center" valign="top" width="25%"><img src="assets/priestess.svg" width="180" alt="Machine priestess"><br><b>Machine priestess</b><br><sub>Every fix is a sacred rite</sub><br><br><i>“The machine forgives your clock's heresy; forty green lights now testify.”</i><br><br><code>/familiar tech</code></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><img src="assets/banshee.svg" width="180" alt="Banshee"><br><b>Banshee</b><br><sub>Mourns your failed tests</sub><br><br><i>“The timezone demon is slain, and my wailing heart grudgingly sings.”</i><br><br><code>/familiar banshee</code></td>
<td align="center" valign="top" width="25%"><img src="assets/gorgon.svg" width="180" alt="Gorgon"><br><b>Gorgon</b><br><sub>Deadpan, and her snakes have opinions</sub><br><br><i>“Forty tests passing, and my snakes grudgingly approve of the timezone fix.”</i><br><br><code>/familiar gorgon</code></td>
<td align="center" valign="top" width="25%"><img src="assets/vampire.svg" width="180" alt="Vampire queen"><br><b>Vampire queen</b><br><sub>Has seen centuries of bugs</sub><br><br><i>“Mortals and their clocks: the sun never once agreed with your local time.”</i><br><br><code>/familiar vampire</code></td>
<td align="center" valign="top" width="25%"><img src="assets/mermaid.svg" width="180" alt="Mermaid"><br><b>Mermaid</b><br><sub>Guardian of the deep, a little mischievous</sub><br><br><i>“Calm waters at last, the night tide no longer fools our little tests.”</i><br><br><code>/familiar mermaid</code></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><img src="assets/reaper.svg" width="180" alt="Reaper"><br><b>Reaper</b><br><sub>Very polite, here for the bugs</sub><br><br><i>“Midnight has nothing on a tricky timezone, but this one is finally put to rest.”</i><br><br><code>/familiar reaper</code></td>
<td align="center" valign="top" width="25%"><img src="assets/kitsune.svg" width="180" alt="Kitsune"><br><b>Kitsune</b><br><sub>A sly fox with a fan of tails</sub><br><br><i>“Timezones love to misbehave after dark, and you caught this sneaky little trickster.”</i><br><br><code>/familiar fox</code></td>
<td align="center" valign="top" width="25%"><img src="assets/necromancer.svg" width="180" alt="Necromancer"><br><b>Necromancer</b><br><sub>Raises dead code; her skeleton waves</sub><br><br><i>“Ha! A timezone ghost, banished from your tests after dark!”</i><br><br><code>/familiar necro</code></td>
<td align="center" valign="top" width="25%"><img src="assets/witch.svg" width="180" alt="Witch"><br><b>Witch</b><br><sub>Every fix is a potion. Mind the cat</sub><br><br><i>“Midnight and clocks never mix well, so I approve this steady brew.”</i><br><br><code>/familiar witch</code></td>
</tr>
<tr>
<td align="center" colspan="4"><b>Yours?</b> <sub>Draw one and send her in.</sub> <a href="#draw-your-own">How to</a></td>
</tr>
</table>

<div align="center"><sub>All twelve reacting to the same fixed timezone bug.</sub></div>

## Commands

| Type | What it does |
| --- | --- |
| `/familiar` | the next one |
| `/familiar vampire` | that one; short forms and nicknames work too: `vamp`, `ghost`, `medusa`, `siren`, `fox`, `grim` |
| `/familiar random` | a surprise |
| `/familiar mini` · `small` · `big` | her size |
| `/familiar talk` · `quiet` | turn her remarks on or off |
| `/familiar off` | hide her, and bring back the built-in `/buddy` pet |

## Is she safe?

She is small enough to read in a few minutes, and she keeps to herself:

- **She doesn't open your files, run programs or connect to websites.** There is no code for any of that, and nothing else gets installed with her.
- **She is silent until you say so.** With `/familiar talk`, she may make one short remark after an answer, at most once a minute in each session, on the line under your prompt.
- **What a remark costs:** one small call to Claude Haiku through your own Claude Code session. It sends the start of your last message and parts of Claude's answer, and it counts toward your usage. `/familiar quiet` stops it.
- **She never holds up an answer.** She redraws once a second and nothing waits for her.
- **She naps.** After five minutes with nothing going on she closes her eyes and stops redrawing, until your next message.

Found a problem? [Report it privately](https://github.com/RootReap3r/familiar/security/advisories/new). To remove her: `/plugin uninstall familiar@familiar`.

## Questions

**How do I add a pet, buddy or mascot to Claude Code?** Install this plugin with the line under [Summon her](#summon-her). There is nothing to set up.

**Can I have a different character than the built-in `/buddy`?** Yes. While a familiar is out she takes that spot, and `/familiar off` gives it back.

**Does it slow Claude Code down?** Not noticeably: working out a picture takes a fraction of a millisecond, each one is kept for next time, and she stops redrawing while she naps.

**I can't see her.** She needs the terminal's fullscreen layout or the desktop app's Code tab, and a window with room to spare. Try `/familiar mini`, or `/reload-plugins`.

## Draw your own

The art is plain text in [`hooks/pixels.ts`](hooks/pixels.ts): draw the left half with letters, and a palette gives each letter its colour. Her personality is one line in [`hooks/voice.ts`](hooks/voice.ts).

```
claude --plugin-dir .      # try her
claude plugin test .       # check her
```

New characters are welcome as pull requests. Please keep them original and family-friendly, and change only the art, names and personality; anything that reaches for files, programs or the network won't be merged.

## License

[MIT](LICENSE). Use her, change her, share her.
