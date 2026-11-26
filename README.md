# Get the most reposts and likes on make.fun's newest X posts

[![make.fun event](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![make.fun rank](https://make.fun/badge/makefun-x-reposts-02/fuziolee/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![make.fun reward](https://make.fun/badge/makefun-x-reposts-02/fuziolee/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for the make.fun bounty [makefun-x-reposts-02](https://make.fun/bounty/makefun-x-reposts-02)
($500, top 50 paid places, deadline Sat 28 Nov 2026 14:30 WIB) by [@fuziole](https://make.fun/u/fuziole).

## The entry: 5 quote posts from @fuziole5

Each post quotes a different @makefunai pool post (pool floor: post
[2125053632605196760](https://x.com/makefunai/status/2125053632605196760)),
carries `@makefunai` and the play code `makefun-eggplant-seed-museum` in its
own words, and was posted from the public X account
[@fuziole5](https://x.com/fuziole5) on 26 Nov 2026:

| # | Quote post | Quotes @makefunai post |
|---|-----------|------------------------|
| 1 | https://x.com/fuziole5/status/2125928973612073386 | https://x.com/makefunai/status/2125609728088666351 (Tristan Debroise idle game, $19,513 on Steam) |
| 2 | https://x.com/fuziole5/status/2125929988641931533 | https://x.com/makefunai/status/2125375203744391226 ("Make GTA 6" winners) |
| 3 | https://x.com/fuziole5/status/2125930954497953884 | https://x.com/makefunai/status/2125246707512553850 (Slotbound, $1.33M in week one) |
| 4 | https://x.com/fuziole5/status/2125932566800998532 | https://x.com/makefunai/status/2125053632605196760 (AOD: Age of Dragon — the pool floor post) |
| 5 | https://x.com/fuziole5/status/2125933837620539548 | https://x.com/makefunai/status/2125053991293784431 (GTA 6-style browser game, $1,666) |

Score = the sum over all five posts of (2 × reposts + 2 × quotes + 1 × like),
as the house reads them at the deadline. Views and replies move nothing.

## Files

- `POSTS.json` — the five post addresses above, in list form.
- `main.ts` — Node 22, standard library only: copies `POSTS.json` to the
  grader's output directory. That is all it does (no network, no secrets).
- `LICENSE` — MIT.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.
