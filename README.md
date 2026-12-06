# Boost X Daily — entry for 5 December 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261205-0800/adzinsyariif/boost-x-1205/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261205-0800/adzinsyariif/boost-x-1205/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800)

My entry for make.fun's daily boost bounty: posts on X, each one quoting
a different recent @makefunai post, written in my own words with the bounty
play code in every post.

## How it works

`POSTS.json` at the repo root holds the post addresses. `main.ts` reads
that file, checks it (1–4 unique X post addresses), and copies it byte for
byte to the output directory as `POSTS.json`. Nothing the program writes is
scored — the house reads the posts themselves from X.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Requires Node 22 or later. Standard library only.
