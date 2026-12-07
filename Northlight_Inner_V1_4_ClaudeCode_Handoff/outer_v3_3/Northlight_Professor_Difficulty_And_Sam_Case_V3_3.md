# Professor presentation insert — Progressive Difficulty + Evidence Discovery (V3.3)

## Slide — Progressive Difficulty: From Learning the System to Managing Trade-offs

| Days | Role in player learning | Design claim | Current status |
|---|---|---|---|
| **22–23** | Tutorial — learn assignments, eligibility, Evidence Log, reassignment | Introduce procedures and feedback | Existing tutorial / Day23 playable baseline; verify Day22 scope separately |
| **24–25** | Foundational application — manage inherited known risks | A fairly identifiable, successful route is deliberately available; delayed Core work can restrict the next day | Full script, implementation contract; do not claim fully integrated until e2e passes |
| **26–28** | Complex trade-offs — prioritize competing objectives and opportunity costs | More constrained choices, cumulative consequences and differentiated delivery outcomes | **Planned design**; no authorized numerical loss or ending logic yet |

**One-line principle:** Difficulty increases through more consequential trade-offs, not simply more tasks or harsher penalties.

### Talk track

"We designed the voyage to increase in complexity. Days 22 and 23 teach the basic assignment and evidence mechanisms. Days 24 and 25 are foundational application: there is a relatively straightforward path through the maintenance tasks, and that is intentional. In our playtests, players typically kept Marek on the sea-chest and sent Sam to inspect Hold 2, rather than using a mid-shift reassignment. We are not treating the absence of reassignment as an error. In the planned Days 26 to 28, the difficulty shifts toward opportunity costs: addressing one legitimate priority may mean giving up another, while new evidence can change whether earlier commitments still make sense."

## Slide — One Physical Risk, Two Knowledge States (reachable edge case)

**C3 branch illustration, NOT the typical observed playtest route:** Day23 Sam inspection makes an authentic H2-01 chalk baseline, but sea-chest remains unfinished. On Day24, if Marek is occupied with sea-chest and tool securing on H2 has not begun, a small crate shift occurs under scripted conditions. Sam may or may not observe it depending on real assigned work or Reserve path.

- **Observed at 10:30**: Sam gives the captain an evidence record (not proof of internal damage), and the Captain may have a noon reassignment choice.
- **Not observed**: physical state persists without player knowledge; if Marek later checks H2 on Day25, the mismatch can be discovered then, but its exact time is not knowable from the late observation.
- **What the trace records**: event/observation provenance, what evidence the player could see at decision time, morning dispatch, noon decision, actual work stage signoff and later discovery.

**Never say**: “Most players see this shift,” “unobserved movement automatically damages instruments,” “all end-state penalties already coded.”

### Talk track

"Here is an intentionally less common but legitimate branch. We separated the event in the world from the evidence available to the captain. A crate can shift relative to an earlier reference mark even when no one notices. If Sam happens to observe it, the captain can reconsider an existing plan. If no one observes it, the player cannot use that evidence, and the difference may only become visible during a later inspection. We are using that distinction to assess decisions against information available at the time, rather than judging players solely by the eventual result."

## Future, not a frozen rule

Day26–28 should later define **guaranteed meaningful operational loss from repeated, actionable warning neglect** and genuinely competing opportunity costs. The present package does not implement such a loss, invent probability weights, or specify cargo/instrument failure. Professors may hear this as a planned second-stage design challenge, not a verified implemented feature.
