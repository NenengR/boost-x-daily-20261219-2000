# Boost X Daily, 19 December 2026 edition

This repository is the entry for `boost-x-daily-20261219-2000` on make.fun.

Four quote posts by @mulan2009 are listed in `POSTS.json`. They answer,
newest first, the @makefunai posts about Git City, Scribbble,
FootballGPT and AI Renamer. Each quoted post was liked from the same
account before its quote was published, and each quote names
@makefunai together with one of this bounty play codes.

Running the entry copies the list into an output folder after checking
its shape:

    mkdir -p out
    MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It needs Node 22 and uses only the standard library. It makes no
network calls and reads nothing outside the repository folder it is
pointed at.
