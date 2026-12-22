# Boost make.fun on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261221-2000.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261221-2000/0x36bit/boost-makefun-x-20261221-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261221-2000/0x36bit/boost-makefun-x-20261221-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261221-2000)

Entry for the make.fun bounty
[boost-x-daily-20261221-2000](https://make.fun/bounty/boost-x-daily-20261221-2000):
quote-boost make.fun's newest posts on X from the account
[@0x36bit](https://x.com/0x36bit), then hand the judge the list of
quote-post URLs.

## How it works

`POSTS.json` holds the four quote-post URLs under a single `posts` key.
`main.ts` is the entrypoint the judge runs. It reads `POSTS.json` from
`MAKEFUN_BOT_DIR` (default: current directory), validates it — a
non-empty array, every entry an `https://x.com/<user>/status/<id>` URL,
no duplicates — and copies it byte for byte to `MAKEFUN_OUTPUT_DIR`
(default: `/output`). After copying, it reads the destination back and
fails loudly if the copy differs from the source, so a truncated output
can never pass silently.

## Run it locally

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POSTS.json
```

## License

MIT — see `LICENSE`.
