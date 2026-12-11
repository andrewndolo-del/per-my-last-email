# Per My Last Email: The Productivity Paradox

## The game we are building

An office investigation inside a fictional company, Halcyon Group. The player can ask the questions they would normally keep to themselves, inspect the paper trail, challenge colleagues and decide what to do with an inconvenient finding.

The promise is **freedom with intelligible consequences**. Curiosity opens opportunities. Reasoning helps distinguish a defensible finding from an attractive story. Social choices determine who benefits, who resents the player and what the company changes.

The first playable case is a deliberately bounded vertical slice: six rooms, seven colleagues and one investigation with three connected questions. It establishes a reusable structure for later cases. It is an authored case, not an unlimited social simulation or a multiplayer world.

## Why the player cares

Halcyon announces that productivity has risen 47%. Management wants the player to approve the story before the internal review. The office appears busy, people are exhausted, and the available definitions do not quite agree.

The player has a concrete job: determine what the claim establishes, explain the limits of the evidence and decide how to intervene. The reward is a discovery that changes the meaning of documents already encountered, followed by a choice with consequences for the office.

The company is a workplace with conflicting incentives. A director can make a sound objection. A friendly analyst can overreach. A disputed document can have an ordinary administrative explanation. Political convenience does not decide whether an inference is supported.

## Player loop

1. **Explore.** Visit a room, inspect an object or approach a colleague.
2. **Ask.** Select a meaningful line of inquiry. Follow-up questions respond to what has been discovered.
3. **Record.** Add a document or testimony to the private case file, keeping its provenance and limits.
4. **Reason.** Draft a finding, attach relevant evidence, consider an alternative explanation and choose confidence.
5. **Revise.** Test the draft privately. A weak finding can be repaired without restarting the case.
6. **Act.** Take findings into the review and choose a public, private or institutional response.
7. **Observe.** Read the consequences, the reasoning audit and the resulting office relationships.

The basic reward is learning something that permits a new action. Score changes are supporting feedback, not the entire reason to play.

## The office

| Room | Dramatic function | What it contributes |
|---|---|---|
| Reception | Official first impression | The public story and the assignment |
| Studio | Work as actually experienced | Production records, a colleague's frustration and practical consequences |
| Analytics | Definitions and interpretation | The index, its component data, competing explanations |
| Boardroom | Authority and persuasion | Management's claims, challenge opportunities and a valid caution |
| Finance | Incentives | What the company rewards and when it approved those rewards |
| Records | Provenance and institutional memory | Versions, retention rules and the difference between missing and destroyed |

The room illustrations establish a coherent place. Room choices are functional navigation rather than a separate movement tax. The first prototype prioritises investigating over spending time steering a character between desks.

## The cast

| Person | Position | Design role |
|---|---|---|
| Ari | Client services | Welcomes the player into the official story and its everyday contradictions |
| June | Studio lead | Knows the cost of visible busyness and supplies operational context |
| Leila | Analyst | A helpful source whose own suspicions need scrutiny |
| Rowan | Operations / metrics | Knows how the index was assembled and why people adopted it |
| Morgan | Director | Defends the policy, uses questionable reasoning, and also makes a legitimate point |
| Naila | Finance | Explains the incentives without claiming to read anyone's mind |
| Theo | Records administrator | Distinguishes a routine record-management event from a proven cover-up |

No character is a permanent truth dispenser. Role, confidence, friendliness and seniority are not substitutes for evidence.

## The case's numerical contract

All case data, people and documents are fictional. The dates refer to two five-day reporting windows. The retro visual style does not require the fictional records to be from 1998.

| Component | Earlier period | Later period |
|---|---:|---:|
| Closed task cards | 70 | 63 |
| Meeting attendances | 15 | 23 |
| Recorded messages | 150 | 150 |
| Accepted assets | 100 | 88 |

The earlier activity index uses weights of 1 per task card, 1 per meeting attendance and 0.1 per message. The later index triples the weight for meeting attendance.

**Reported comparison:**

- Earlier: `70 + 15 × 1 + 150 × 0.1 = 100`.
- Later: `63 + 23 × 3 + 150 × 0.1 = 147`.
- Comparing these two totals produces 47%, but the measurement rule changed.

**Valid stable-weight alternatives:**

- With the earlier weights applied to both periods: `100 → 101`, or **+1%**.
- With the later weights applied to both periods: `130 → 147`, or approximately **+13.08%**.

Both stable comparisons are legitimate. The case must accept the reasoning behind either one. Neither result establishes that useful production rose by the same percentage.

Accepted assets fall from 100 to 88, a **12% fall in accepted-asset count**. Task cards and accepted assets are different units: a task card may bundle several assets. The case does not establish changes in labour productivity, complexity-adjusted value or quality from this count alone. Labour hours, complexity and value cannot be invented to make the case more conclusive.

## Three linked findings

### 1. What does the 47% claim establish?

The player needs to distinguish the activity index from useful output and recognise the effect of changing weights. A strong finding uses the definition and the underlying data, then states a bounded conclusion.

The underlying reasoning issue includes equivocation when a speaker shifts from one meaning of “productive” to another. The name is less important than showing where the inference changes meaning.

### 2. What explains the work pattern?

The player can discover that a conditional bonus rewards a comparable activity-index improvement. This establishes an incentive worth examining, without establishing that it caused the reporting error. The calendar series also shows more meeting attendances alongside fewer accepted assets. An earlier client approval hold and changed review capacity supply alternatives to a simple meeting-caused-the-decline story. The records do not isolate the size or direction of a meeting effect.

A good intervention can propose a test: compare like periods, retain useful coordination, track accepted output and investigate workload differences. A blanket ban on meetings is not logically required by the findings.

### 3. What can we infer about intent?

A changed metric, a convenient bonus policy and a deletion status line can justify further questions. They do not automatically establish deliberate fraud by a named person. Version history, timing and retention policy matter.

The case allows the player to criticise a misleading claim without pretending to know the speaker's mental state. It also allows the player to make an accusation and experience the consequences of overstating the evidence.

## Reasoning mechanics

The case board evaluates distinct parts of a finding:

- **Conclusion:** is the claim appropriately narrow?
- **Evidence:** do the selected records supply the needed premises?
- **Relevance:** does each item bear on this particular claim?
- **Alternatives:** has a live rival explanation been addressed?
- **Confidence:** does certainty exceed what the evidence permits?

Multiple combinations of evidence can satisfy the necessary reasoning roles. The engine should not require an arbitrary pair of item IDs when another available combination supports the same inference.

An unsupported claim is not necessarily false. A suspected motive is not an established intention. A faulty argument can reach a true conclusion. Conceding a valid objection is a useful action in the game.

Private draft feedback is a reasoning aid. Social approval is tracked separately. A politically advantageous move can be epistemically weak; a defensible finding can be delivered badly or used selfishly.

### Fallacies in context

The case includes opportunities to restore a distorted position, question a manufactured either/or choice, request the missing premise and challenge an unsupported causal conclusion. The player demonstrates the problem through a response, not by selecting a Latin label.

The distinction matters because informal fallacy assessment depends on the argument and its context. Relevant expertise, precedent or consensus can be legitimate evidence. These design constraints draw on the [Stanford Encyclopedia of Philosophy's discussion of fallacies](https://plato.stanford.edu/entries/fallacies/).

The game's treatment of association, alternative explanations and confirmation bias is informed by [Statistics Canada's correlation and causality material](https://www.statcan.gc.ca/en/wtc/data-literacy/catalogue/892000062021002). These references inform the reasoning rules; the fictional case is original writing.

## Political freedom

Findings and interventions are separate choices. The review should support different motives:

- Repair the policy with a limited test and a corrected account of the numbers.
- Use the findings privately to negotiate influence or protect colleagues.
- Make a public accusation, accepting responsibility for its evidential limits.
- End the investigation with an incomplete or compliant account and see what persists.

The evaluation explains the reasoning quality and the office consequences separately. There is no single “best employee” meter that turns obedience into truth.

Small acts of mischief provide relief and character. They can change a reply or a relationship, but they must not permanently remove an indispensable clue. Asking an ordinary question should not randomly end a run.

## Fairness and discovery

The first case should be finishable in more than one room order. Essential clues need explicit leads, readable descriptions and plausible locations. New questions should explain what discovery made them available. Re-reading documents should be free.

The player can inspect a source before forming a conclusion, revisit it from the case board, change their mind and correct an earlier assertion. Private learning should not be trapped behind irreversible political punishment.

The action count advances with meaningful actions. The fictional 16:00 hearing is player initiated; there is no real-time deadline. Reading slowly or leaving the tab causes no penalty. There are no daily streaks or absence penalties.

Hints should answer “where can I investigate next?” before supplying the solution. References should help explain a reasoning move after the player encounters it.

## Presentation and accessibility

The visual identity retains CORP/OS 98: teal desktop, navy title bars, grey raised controls, paper-coloured documents and pixel illustrations. Long passages use readable text rather than a decorative pixel font. All navigation and actions must be available without drag-and-drop.

The phone layout stacks the investigation, makes the directory scroll horizontally and retains sufficiently large controls. Dialogs need labels, keyboard focus management and Escape dismissal. Tables must fit or scroll without pushing the whole page sideways. Reduced-motion preferences are respected.

The case stores progress in a separate local-storage key. The arcade's saved games are not altered. The application makes no external requests during play. An unavailable browser store should produce a visible notice.

## Technical shape

The case is assembled into a standalone `public/investigation/index.html`. The existing arcade remains at `/`.

| Source | Responsibility |
|---|---|
| `src/investigation/data.js` | Case facts, rooms, people, conversations, evidence, reasoning criteria and outcomes |
| `src/investigation/engine.js` | State, conditions, navigation, discoveries, draft evaluation, reactions, hearing and saves |
| `src/investigation/art.js` | Original room illustrations and character portraits |
| `src/investigation/styles.css` | Retro interface and responsive layout |
| `src/investigation/shell.html` | Shared desktop frame and accessible application regions |
| `build.py` | Dependency-free assembler for the arcade and investigation |

The saved state should contain what the player knows, which conversations happened, the current draft findings, office reactions and the chosen outcome. The underlying authored facts remain separate from character beliefs and player assertions. `OFFICE.snapshot()` exposes a read-only copy for verification.

Authoring additional cases should require new facts and interactions rather than another bespoke UI. Future content can reuse reasoning roles such as measurement continuity, comparable groups, chronology, corroboration and source reliability.

## What comes after this case

The next two proposed cases extend different reasoning skills rather than repeating the same numerical trick:

1. **The Employee Who Doesn't Exist.** Payroll, role changes and unreliable testimony; identity, alternative hypotheses and the limits of absence as evidence.
2. **The Transformation That Cannot Fail.** Moving criteria, selective reporting and self-sealing explanations; falsifiability, counterfactuals and institutional incentives.

These are future case concepts, not playable content in this release. Persistent employee ambitions, a longer career, room customisation and player-created departments belong to later simulation work.

Replayability in this first release comes from different inquiry orders and interventions. A second playthrough cannot erase the player's knowledge of its authored mystery. Longer-term replayability requires additional cases and interacting social systems; shuffling numbers or adding an endless question feed would not deliver that promise.

## Acceptance criteria

The first release is ready when a player can finish the case through more than one discovery route, repair a weak finding, challenge a trusted colleague, concede a director's valid point and see a clearly explained ending. Numerical claims must be internally consistent. Essential evidence must remain reachable. Reloading must preserve progress and draft selections. The mobile version must expose the same actions as desktop.

The experiential test is more demanding: the player should finish with a particular incident to retell, a defensible explanation of what the numbers meant, and a desire to try a different intervention.
