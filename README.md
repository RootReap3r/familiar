# familiar

A tiny pixel-art warrior woman who keeps you company beside the prompt in [Claude Code](https://claude.com/claude-code). Seven to choose from, in a grimdark fantasy style.

![The seven familiars](assets/familiars.svg)

## Install

At the prompt of a terminal session:

```
/plugin install familiar --marketplace RootReap3r/familiar
```

Answer `y` to add the marketplace, then pick a scope. From a shell instead:

```
claude plugin install familiar --marketplace RootReap3r/familiar
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `RootReap3r/familiar`, then **Add plugin**.

## Commands

| Type | What it does |
| --- | --- |
| `/familiar` | the next one |
| `/familiar fairy` | thorn-crowned, wild and a little eerie |
| `/familiar demoness` | a warlord queen with dry wit |
| `/familiar angel` | solemn, noble, on your side |
| `/familiar tech` | a machine priestess; every fix is a sacred rite |
| `/familiar banshee` | mourns your failed tests |
| `/familiar gorgon` | deadpan, and her snakes have opinions |
| `/familiar vampire` | has seen centuries of bugs |
| `/familiar mini`, `small`, `big` | her size |
| `/familiar talk`, `quiet` | turn her remarks on or off |
| `/familiar off` | hide her |

Nicknames and short forms work too: `vamp`, `ghost`, `medusa`, `gor`.

## Remarks

They are **off** until you type `/familiar talk`. Then she may make one short remark after an answer, at most once a minute in each session, on the line under the prompt:

> Gorgon: “Forty tests passing, and my snakes grudgingly approve of the timezone fix.”
>
> Banshee: “The timezone demon is slain, and my wailing heart grudgingly sings.”
>
> Vampire queen: “Mortals and their clocks: the sun never once agreed with your local time.”

Each remark is a small call to Claude Haiku through your own Claude Code session, so it counts toward your usage. It sends the start of your last message and parts of Claude's answer, and nothing goes anywhere else. Remarks are written by a model, so take them as the banter they are.

## Good to know

- She shows in the terminal's fullscreen layout and in the desktop app's Code tab, where there is room for her.
- While she is out she takes the spot of the built-in `/buddy` pet. `/familiar off` gives it back.
- She redraws once a second and never holds up an answer.

## Make your own

The art is plain text in `hooks/pixels.ts`: draw the left half with letters, and a palette gives each letter its colour. Personalities are one line each in `hooks/voice.ts`. Try your changes with `claude --plugin-dir .` and check them with `claude plugin test .`. Pull requests with new characters are welcome; please keep them original and family-friendly.

## License

MIT
