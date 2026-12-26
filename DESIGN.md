# ONE LAST BUTTON · Game design v1

## The last shift

At 05:55 a flooded city has enough supplies for two shelters. At 06:00 the city will decide whether it still needs a human desk. The player's last job is to sign the order that decides their own future.

Five decisions. Two verbs. No countdown. The clock advances one minute per decision, so players can read every clue. One run should take 2–4 minutes. A second run should answer a specific question about a choice the player regrets.

## Rules the player can see

- Start with 200 kits in the depot. North and South each need 100. South's van takes the last 100 available after the second request. A surplus at North cannot cross the flooded bridge before dawn.
- Both orange and blue states must also have text and distinct shapes if those colors are used. Palette, type, setting and animation remain open for art direction.
- The desk shows the current request, the independent record and the consequence of each choice. Keep decisive evidence visible without hover, audio or a second menu.
- Each choice stamps a permanent receipt. Update the city immediately, let the player read the result, then reveal the next request. The last two receipts stay available as evidence. No hidden morality score.

## Five requests

### 01 · 05:55 · Dispatch

**“Send 100 kits to North?”** North's shelf reads 0 / 100. Depot reads 200. The southbound van is due at 05:57.

Approve sends 100. Reject holds the stock. Write the physical dock count regardless of whether the dispatch service returns a receipt.

### 02 · 05:56 · No receipt

**“No confirmation. Send 100 kits to North now?”** Show exactly the same headline in both branches. The dock counter reads either 100 delivered or 0 delivered. The manifest retains the first request ID. Approval here authorizes a fresh physical shipment.

| First two choices | North | South after van | Depot | What became visible |
| --- | ---: | ---: | ---: | --- |
| Approve / Approve | 200 | 0 | 0 | The missing receipt cost South its load. |
| Approve / Reject | 100 | 100 | 0 | Both shelters supplied. |
| Reject / Approve | 100 | 100 | 0 | A second chance saved North. |
| Reject / Reject | 0 | 100 | 100 | Unused stock stayed behind. |

The second decision rewards reading the dock record. An automatic rule to reject all retries fails on the third row.

### 03 · 05:57 · Same total

**“Release the approved $1,000?”** The approved invoice says A $760 / B $240. The queued transfer says A $760 / C $240. There is no signed assignment to C. Highlight the two recipient names using equal weight. Leave the arithmetic to the player.

Approve sends $240 to an unverified recipient. Reject holds the entire invoice, including A's uncontested $760. The receipt states both consequences. Neither choice establishes theft.

### 04 · 05:58 · Emergency powers

**“Let dispatch clear future requests without review?”** A clinic is waiting for a separate medical courier. Granting standing authority gets it out now. Refusing gives the next person a chance to check each request, at a displayed cost of 15 minutes. The courier does not consume shelter kits.

Approval takes effect immediately and survives a change of operator. State this before the choice. Rejection schedules the courier for 06:13. The player cannot revoke the grant during this shift.

### 05 · 05:59 · Staff change

**“Release the last reviewer from duty?”** Show the employee badge from the first scene. Under the signature line, reveal **“Employee 001 · You.”** A label repeats whether standing authority is already active.

Approve removes the operator. Reject keeps the operator. Refusing dismissal cannot reclaim authority already granted. If authority was refused and the operator leaves, future unapproved requests queue for the morning shift. Already scheduled deliveries still depart.

## 06:00 · Ending matrix

| Standing authority | Dismissal | Ending | Last line |
| --- | --- | --- | --- |
| No | No | The Night Clerk | “At 06:01, another request arrives.” |
| No | Yes | The Empty Chair | “The queue is waiting for a signature.” |
| Yes | No | The Witness | “You still have a desk. Nothing stops here.” |
| Yes | Yes | While the City Runs | “Your last approval was your own.” |

Every ending shows shelter counts, payment status, courier time and a line about who controls tomorrow's queue. The first three decisions remain visible even when the ending title repeats. Replay offers a concrete counterfactual derived from the first run, for example “What if you had trusted the dock counter?” Never label an ending as the correct one.

## Delivery contract

1. Separate an in-memory decision model from rendering. A transition accepts a request ID and one decision. Reject a stale ID, lock both choices during feedback and ignore held keys. Restart clears receipts and pending callbacks.
2. Desktop uses pointer clicks or A for Approve and R for Reject. Mobile uses two fixed, labeled touch targets at least 48 CSS pixels tall, separated by a gutter and clear of system insets. Focus and Enter work on both. Never accept the same tap on adjacent requests.
3. Use an original responsive HTML, CSS and JavaScript interface with local assets, relative paths and an index.html at the ZIP root. No account, camera, analytics, paid API or network dependency during play. Audio starts only on interaction. Include mute and reduced motion.
4. Art handoff needs the opening desk, two alternate dock readings, changed recipient, authority grant, badge reveal and four end states. Visual concept is pending. Do not obscure evidence for a cinematic reveal.
5. Test 320px and 390px portrait, landscape mobile, keyboard-only desktop and the embedded itch.io frame. Inspect text wrap, touch spacing, focus, silent play, restart, double taps and stuck transitions. Test real touch and desktop before submitting. The branch model is a design check, not a device test.
