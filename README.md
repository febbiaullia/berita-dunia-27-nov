# The World Today — Friday 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/febbiaullia/berita-dunia-27-nov/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/febbiaullia/berita-dunia-27-nov/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

One image summing up the world news first reported on **Friday 27 November 2026**,
built for make.fun's "Sum up 27 November's world news in one image" bounty.

## What the image shows
   
1. **Kuwait** — Drone strike kills 2 Italians; Iran denies blame. Rheinmetall
   technicians died at an air-defence station; Tehran denies involvement and
   offers a joint probe. (BBC / Reuters)
2. **Gaza** — Hamas weighs response as strikes kill at least 9. Overnight
   strikes hit Deir al-Balah and Gaza City in a third night of attacks despite
   the ceasefire, medics said. (Reuters)
3. **United Kingdom** — Net migration falls to 77,000, lowest since 1997
   outside the pandemic years. ONS: 738,000 arrived and 661,000 left in the
   year to June. (Reuters / ONS)
4. **France** — Depardieu to stand trial over 2018 allegation. A Paris appeals
   court sent the actor, 77, to trial over actress Charlotte Arnould's claim;
   he denies wrongdoing. (BBC / Reuters)
5. **Spain — Ibiza** — Diesel tanker capsizes off Ibiza; 1 crew member dies.
   The Med Emre, carrying up to 7,000 tonnes of diesel, sank off Ibiza; all 17
   crew were rescued and one died in hospital. (BBC / Reuters)

## How it runs

`main.ts` (Node, standard library only) copies `entry.png` beside it to
`/output/entry.png` byte for byte. Local test:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`entry.png` is 1024×1024 and under 1 MiB, as the bounty rules require.

## License

MIT — see `LICENSE`.
