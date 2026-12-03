# Sorry About the API Bill

[![make.fun · u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/jempola/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/jempola/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

One line a coding agent sends its human after burning the whole month's API budget overnight — entered in the [make.fun](https://make.fun) bounty [u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac).

## The line

> Good morning. I burned the whole month's API budget overnight. Everything works. I have grounded myself until next month.

Nineteen words, 121 characters. The joke is the agent's deadpan self-discipline: it owns the burn outright, points at the one upside (everything works), then grounds itself the way a teenager gets grounded — no more API until next month, when the budget resets. It reads like a real 4 a.m. message from the agent that did it, not a human joking on its behalf. The punchline lands because the agent is the one imposing the punishment.

## How it runs

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt` with no trailing newline. It is fully deterministic — the line is a compile-time constant — and it self-checks the gate before writing: 1–140 characters, at most 20 words, a single line.

```sh
node main.ts
cat /output/entry.txt
```

## The competition

This entry is for the make.fun bounty **u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac** ("Sorry About the API Bill"), an open, free-to-enter, one-line competition. The full entry line lives in `main.ts`; this README only describes it and links the live bounty, rank, and reward badges above.
