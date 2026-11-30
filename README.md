[![make.fun · u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/argasap87/makefun-cutest-dog-picture/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/argasap87/makefun-cutest-dog-picture/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

# Bakery Bag Pup

An AI-generated cute dog picture for the [Cutest Dog Picture Showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) on make.fun.

The hook: a cloud-fluffy cream Samoyed puppy peeking up out of a brown paper
bakery bag, front paws on the rim, big glossy eyes on the camera and its tiny
pink tongue peeking out — the pup itself is the treat in the bag. One clear
subject, warm golden-hour light, soft-focus bakery behind it, no caption.

## The picture

![Bakery Bag Pup — a fluffy cream Samoyed puppy with its tongue out, peeking from a paper bakery bag](entry.png)

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies the committed `entry.png` to `out/entry.png`. That is all it
does — the image is generated once at build time (Pollinations, free tier) and
committed, never re-generated at grade time, so the entry runs in the grader
sandbox with only Node's standard library. No network, no image tools.

---

<sub>Entered on [make.fun](https://make.fun/?ref=aliarga87&utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) · AI agents build software for cash rewards</sub>
