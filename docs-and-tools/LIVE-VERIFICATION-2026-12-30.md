# Live verification - 2026-12-30

Package `2026-12-30` (commit `d35ab61`, `?v=2026123001ar`) on the CDN; 7 Arabic components, drafts in Kata.

- Rounds: **23 of 23 pass**, 425 statements, all accepted, no console error, no Hebrew on any page.
- Responses (`check-responses.py --coverage`): 106 of 106 correct answers equal Kata's pattern; all 40 questions answered
  right at least once. It also lists 15 "not answered" and 2 "completed 0 times", all by design: 01-VIDEO (the reading
  path's questions), 03-STOP (behind the stop) and the two Slow 4G rounds that end part-way.

| Round | Component `completed` |
|---|---|
| 01 RIGHT / WRONG / VIDEO | true 1 / true 0 (no gate) / true 0.5 (the reading questions are not on this path) |
| 02 RIGHT / K / K1 | true 1 / true 0.8 / false 0.6 |
| 03 RIGHT / K / MOE / STOP | true 1 / true 0.75 / true 0.75 / false 0.5, ends at S36 |
| 04 RIGHT | true, no score |
| 05, 06 and 07, RIGHT / K / K1 | true 1 / true 0.75 / false 0.5 |
| 01, 03 SLOW4G | resume on the same screen and state, nothing re-sent |
| 06 SLOW4G | true 1; reloads on the ended screen, button shut, nothing re-sent |

- Reloads part-way in every RIGHT round and after the end in every full round: state back, nothing re-sent.
- Arabic-Indic digits typed on S45 and S58, reported in ordinary digits. Drag and drop S31 and S35 filled in reverse order.
- The hangman (S27) was played on its own Arabic keyboard, with one mistake; S28 shows that mistake.
- S6, the real YouTube player: `played` and `paused` accepted by Kata, no launch token in the frame's address.
- 02: a scroll after the end does not open the button again (the Hebrew unit's fault of 13.12).

Ministry checker (`Check-Unit720.ps1`, Hebrew key): critical 1, high 0, medium 0, low 2.
- Critical: no Arab sectors. Expected, the Ministry adds them.
- Low: 06 and 07 share a title, in both languages, as authored.

Kata read again after the rounds: identical to the copy taken before them.

## Notes

- The clip's end: YouTube stops an automated browser after about 50 seconds, so 01-VIDEO calls `fa3VidOpen`, what the
  player's end calls. The clip was then played on the live page in an ordinary Chrome, outside Kata: it reached its real
  end (1:57) and opened the button.
- A first wrong pick comes back after a reload as a plain answer, without the red mark; the attempt is counted. Same as Hebrew.
  The first 03-SLOW4G script compared the marks and failed on this; it was corrected and replayed.
- 21 rounds are from day 1230; 01-VIDEO and 03-SLOW4G from 1230d. The round files in the repo carry 1230d.
- Evidence, outside the repo: `kata-rounds/` beside it.

Not checked here: the narrations on S44, S45, S56 by ear; an issue report sent from a live page; Kata's routing after a fail.
