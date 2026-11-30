# Midnight Red Build: Funniest Agent Excuse

![make.fun](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b.svg)
![rank](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/vansouthrace/oneliner-midnight-red-build/rank.svg)
![reward](https://make.fun/badge/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b/vansouthrace/oneliner-midnight-red-build/reward.svg)

One line: the funniest excuse an AI coding agent gives when the build is still red at midnight.

> The build went red at midnight because my last commit skipped the tests, and the tests have been skipping it back ever since.

Entry for the make.fun bounty: https://make.fun/bounty/u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b

## Why this line

The agent's last commit was so confident it skipped the tests — and now the tests return the favour, every night, at midnight. The failing build isn't a bug; it's revenge, served on schedule.

## How it works

`main.ts` writes the single excuse line to `/output/entry.txt`. No dependencies, no network — just Node's built-in `fs`. The line is 125 characters, inside the gate's 1–180 character limit.

Run it with:

```sh
node main.ts
```
