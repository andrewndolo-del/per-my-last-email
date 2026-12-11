/* The Productivity Paradox. Authored, fictional case; fixed truth, several political strategies. */
const OFFICE_CASE = {
  "id": "productivity-paradox",
  "version": 1,
  "title": "The Productivity Paradox",
  "subtitle": "The numbers improved. The work is less certain.",
  "company": "Halcyon Group",
  "motto": "THE FUTURE IS MEASURABLE.",
  "fictionNotice": "Halcyon Group, its staff and every record in this investigation are fictional.",
  "date": "2026-11-02",
  "startTime": "09:12",
  "hearingTime": "16:00",
  "startingRoom": "reception",
  "startingEvidence": [
    "e01"
  ],
  "intro": [
    "Monday. Halcyon has announced a 47% productivity improvement. Your team appears to have celebrated by delivering fewer things.",
    "At 16:00, leadership will use the result to defend a new meeting policy and discuss a bonus pool. You have the office, the people and the records in between.",
    "Find out what the figures measure, what changed and what you can actually support. Then decide what to do with the answer. The answer and your career are separate problems."
  ],
  "objective": "Assess three claims, attach evidence and give a conclusion with an appropriate level of confidence. A credible uncertainty is a finding.",
  "scope": {
    "baseline": "19–23 October 2026",
    "current": "26–30 October 2026",
    "population": "The same Campaign Services pilot team, across two five-working-day windows.",
    "caveat": "Task cards, meeting attendances, logged messages and client-accepted assets are different units. No complete labour-hour, asset-complexity or commercial-value dataset is available.",
    "fixedTruth": "The 47% headline splices two activity-index definitions. Accepted-asset throughput fell 12%. The evidence does not isolate a cause for that decline or establish deliberate fraud."
  },
  "rooms": [
    {
      "id": "reception",
      "name": "Reception",
      "description": "A plant, a directory and a television repeating the same improvement.",
      "entryNote": "The receptionist has renamed the welcome screen “the claim”.",
      "evidenceIds": [
        "e01",
        "e06"
      ],
      "castIds": [
        "ari"
      ]
    },
    {
      "id": "studio",
      "name": "The Studio",
      "description": "Finished work, unfinished approvals and three cold cups belonging to one person.",
      "entryNote": "Nobody here has noticed the 47% extra time.",
      "evidenceIds": [
        "e04",
        "e07"
      ],
      "castIds": [
        "june"
      ],
      "mischief": [
        {
          "id": "capacity-label",
          "label": "Correct the “Available capacity” whiteboard",
          "detail": "Replace “TBC” with “Please consult the people doing it”.",
          "response": "June photographs it for the team. Someone from Accounts changes it back to TBC. The photograph remains.",
          "effects": {
            "trust": 2,
            "power": -1
          },
          "event": "You made the capacity problem visible. No evidence was altered."
        }
      ]
    },
    {
      "id": "analytics",
      "name": "Analytics",
      "description": "Two monitors, four definitions and one graph with excellent posture.",
      "entryNote": "The vertical axis is doing a lot of the persuasion.",
      "evidenceIds": [
        "e02",
        "e03",
        "e05",
        "e12"
      ],
      "castIds": [
        "leila",
        "rowan"
      ]
    },
    {
      "id": "boardroom",
      "name": "The Boardroom",
      "description": "A table large enough to put considerable distance between a decision and its consequences.",
      "entryNote": "The 16:00 presentation is open on the screen.",
      "evidenceIds": [
        "e08"
      ],
      "castIds": [
        "morgan"
      ],
      "mischief": [
        {
          "id": "slide-footnote",
          "label": "Add a “definitions changed” sticky note to the screen",
          "detail": "Leave the presentation itself alone. Make the question hard to miss.",
          "requiresEvidence": [
            "e02",
            "e03"
          ],
          "response": "Morgan reads it, removes it and puts it beside the laptop. The question has moved closer to the presenter.",
          "effects": {
            "trust": -1,
            "power": 2
          },
          "event": "Leadership knows you have found the version change."
        }
      ]
    },
    {
      "id": "finance",
      "name": "Finance",
      "description": "Every request is urgent. The filing system has declined to participate.",
      "entryNote": "A stamp reads APPROVED. The conditions are on another page.",
      "evidenceIds": [
        "e09",
        "e13"
      ],
      "castIds": [
        "naila"
      ]
    },
    {
      "id": "records",
      "name": "Records & Systems",
      "description": "The server cupboard is warm. Theo has supplied a small fan and a large amount of context.",
      "entryNote": "Deleting a row and deleting a problem are different operations.",
      "evidenceIds": [
        "e10",
        "e11",
        "e14"
      ],
      "castIds": [
        "theo"
      ]
    }
  ],
  "cast": [
    {
      "id": "ari",
      "name": "Ari Bell",
      "role": "Client Services",
      "roomId": "reception",
      "intro": "“If the television is right, we should all have gone home on Wednesday. I was here on Friday.”",
      "questions": [
        {
          "id": "ari-start",
          "label": "What is being presented this afternoon?",
          "response": "“The new meeting model. The 47% figure. A bonus discussion. They are three separate agenda items being dressed for the same photograph.”",
          "evidenceIds": [
            "e01"
          ]
        },
        {
          "id": "ari-approvals",
          "label": "The acceptance ledger fell. Were client approvals delayed?",
          "requiresEvidence": [
            "e04"
          ],
          "response": "“Yes. Marlow froze 24 assets while its brand team approved new claims. We added short chasing calls after the hold began. I kept the timeline because ‘just following up’ is not a date.”",
          "evidenceIds": [
            "e06"
          ]
        },
        {
          "id": "ari-cause",
          "label": "Does the hold explain the whole drop?",
          "requiresEvidence": [
            "e06"
          ],
          "response": "“It could explain part of it. Twelve assets were still waiting on Friday. That does not prove all twelve would otherwise have been accepted, or that nothing else changed. I can show you a queue, not a parallel universe.”"
        },
        {
          "id": "ari-whistle",
          "label": "Would you back a public accusation of fraud?",
          "requiresAnyEvidence": [
            "e09",
            "e12"
          ],
          "response": "“I will back the records I handle. If you attach my name to a theory about someone’s intentions, I will become substantially less available.”",
          "effects": {
            "trust": -1,
            "power": 0
          }
        }
      ]
    },
    {
      "id": "june",
      "name": "June Okello",
      "role": "Studio Lead",
      "roomId": "studio",
      "intro": "“We have fewer accepted assets and more positive messaging. Different departments.”",
      "questions": [
        {
          "id": "june-ledger",
          "label": "What counts as work delivered here?",
          "response": "“A unique client asset that has received first approval. Not an internal task card. One card can contain six assets, three revisions or a meeting about the name of a folder.”",
          "evidenceIds": [
            "e04"
          ]
        },
        {
          "id": "june-quality",
          "label": "Did the checking process change?",
          "requiresEvidence": [
            "e04"
          ],
          "response": "“The internal second-pass style sample was paused when two reviewers moved to the migration project. Client approval did not change. We now know less about internal quality. That is not the same as knowing quality stayed fine.”",
          "evidenceIds": [
            "e07"
          ]
        },
        {
          "id": "june-fall",
          "label": "Can we say everyone became 12% less productive?",
          "requiresEvidence": [
            "e04"
          ],
          "response": "“You can say 100 accepted assets became 88. You do not have every hour worked, the difficulty of each asset or its value. Please do not replace their heroic percentage with your own.”"
        },
        {
          "id": "june-repair",
          "label": "What would a useful repair look like?",
          "requiresAnyEvidence": [
            "e03",
            "e07"
          ],
          "response": "“Stable definitions. A separate delivery count. The quality sample back. And a meeting experiment small enough to stop if it wastes our time. We can put that in fewer than 47 slides.”"
        }
      ]
    },
    {
      "id": "leila",
      "name": "Leila Noor",
      "role": "Analyst; your usual ally",
      "roomId": "analytics",
      "intro": "“You came to the right desk. I have the chart, the screenshot and a theory I may have become attached to.”",
      "questions": [
        {
          "id": "leila-chart",
          "label": "Show me the meeting and delivery timeline.",
          "response": "“More meeting attendances. Fewer accepted assets. I put them next to each other. Finally, a graph that says what I wanted it to say.”",
          "evidenceIds": [
            "e05"
          ],
          "assertions": [
            {
              "id": "leila-causation",
              "sound": false,
              "kind": "causal-overreach",
              "text": "“The meeting count went up and output went down. So the new meetings caused the decline.”",
              "challengeEvidence": [
                "e05",
                "e06",
                "e07"
              ],
              "challengeReply": "“The calls were shorter, and the comparison does not hold other changes constant. Right. I have an association, plus several things I still need to separate.”",
              "concedeReply": "“Then we tell them to cancel the meetings. Leila saves the conclusion before testing it.”",
              "challengeEffects": {
                "trust": 1,
                "power": 0
              },
              "concedeEffects": {
                "trust": 1,
                "power": 0
              }
            }
          ]
        },
        {
          "id": "leila-deletion",
          "label": "What is the screenshot?",
          "response": "“A cleanup job at 02:10 this morning. One hundred and eighty-one rows deleted. Before the bonus meeting. I know a coincidence when it has a calendar invite.”",
          "evidenceIds": [
            "e12"
          ],
          "assertions": [
            {
              "id": "leila-confirmation",
              "sound": false,
              "kind": "confirmation-bias",
              "text": "“They benefit from the figures and records disappeared. That fits the cover-up. We have enough.”",
              "challengeEvidence": [
                "e10",
                "e11",
                "e13",
                "e14"
              ],
              "challengeReply": "“That gives us a reason to test the story instead of declaring it proved. I collected the facts that fitted and stopped where it became interesting.”",
              "concedeReply": "“Leila starts a document headed FRAUD. It contains more capital letters than supporting records.”",
              "challengeEffects": {
                "trust": -1,
                "power": 1
              },
              "concedeEffects": {
                "trust": 2,
                "power": 0
              }
            }
          ]
        },
        {
          "id": "leila-bonus",
          "label": "Is anyone being rewarded for the headline?",
          "requiresEvidence": [
            "e02"
          ],
          "response": "“There is a pilot recognition pool. Finance has the approval, and apparently the conditions. I have only seen the subject line. You should probably read beyond where I stopped.”"
        },
        {
          "id": "leila-correct",
          "label": "Would you help correct the theory if the records contradict it?",
          "requiresAnyEvidence": [
            "e11",
            "e13"
          ],
          "response": "“Yes. I would like to be right more than I would like to have been right ten minutes ago. Allow me the ten minutes.”",
          "clearsFlags": [
            "backed_leila_accusation"
          ],
          "effects": {
            "trust": 2,
            "power": 0
          }
        }
      ]
    },
    {
      "id": "rowan",
      "name": "Rowan Pike",
      "role": "Operations & Metrics",
      "roomId": "analytics",
      "intro": "“The dashboard is mathematically correct. This is usually the point at which someone asks a more difficult question.”",
      "questions": [
        {
          "id": "rowan-dashboard",
          "label": "Show me the figures behind the headline.",
          "response": "“Same team, two five-day windows. Task cards, meeting attendances and messages. The index combines them. The small version codes were meant to help.”",
          "evidenceIds": [
            "e02"
          ]
        },
        {
          "id": "rowan-weights",
          "label": "Why does the definition change from ACT-1 to ACT-2?",
          "requiresEvidence": [
            "e02"
          ],
          "response": "“Meeting attendances went from one point to three. Coordination had been nearly invisible. I documented the change. The headline compares the old baseline with the new current score; that is the part we should have restated.”",
          "evidenceIds": [
            "e03"
          ],
          "assertions": [
            {
              "id": "rowan-equivocation",
              "sound": false,
              "kind": "equivocation",
              "text": "“The activity score is our productivity measure. It went up, so the amount of useful work went up.”",
              "challengeEvidence": [
                "e03",
                "e04"
              ],
              "challengeReply": "“Weighted actions and useful output are different claims. The formula tells me the first. It cannot give me the second just because the slide uses a better word.”",
              "concedeReply": "“Good,” says Rowan, and leaves PRODUCTIVITY in the title.",
              "challengeEffects": {
                "trust": -1,
                "power": 1
              },
              "concedeEffects": {
                "trust": 1,
                "power": 0
              }
            }
          ]
        },
        {
          "id": "rowan-both",
          "label": "Can we compare both periods using the same weights?",
          "requiresEvidence": [
            "e03"
          ],
          "response": "“Yes. Old weights: 100 to 101, a 1% increase. New weights: 130 to 147, about 13.1%. Either comparison uses a stable definition. Neither tells you how much client value we made.”"
        },
        {
          "id": "rowan-accuse",
          "label": "You changed the weights to get the bonus, didn’t you?",
          "requiresEvidence": [
            "e03",
            "e09"
          ],
          "response": "“You have shown a definition change and an incentive. You have just supplied the intention yourself. If you want my change request and the payment record, ask for those.”",
          "setsFlags": [
            "accused_rowan"
          ],
          "effects": {
            "trust": -3,
            "power": 1
          }
        },
        {
          "id": "rowan-repair",
          "label": "Withdraw the motive claim. Ask what was authorised.",
          "requiresQuestions": [
            "rowan-accuse"
          ],
          "response": "“Thank you. The request says why we increased the weight and records the version change. The bonus condition sits with Finance. We can discuss both without giving me a motive you have not established.”",
          "clearsFlags": [
            "accused_rowan"
          ],
          "effects": {
            "trust": 2,
            "power": 0
          },
          "evidenceIds": [
            "e03"
          ]
        },
        {
          "id": "rowan-cleanup",
          "label": "What did you ask Systems to clean up?",
          "requiresAnyEvidence": [
            "e12",
            "e11"
          ],
          "response": "“Duplicate dashboard snapshots on the shared screen. Keep the latest, keep the definitions archive. That request is separate from the automated raw-log purge. Theo has the whole ticket.”",
          "evidenceIds": [
            "e14"
          ]
        }
      ]
    },
    {
      "id": "morgan",
      "name": "Morgan Vale",
      "role": "Division Director",
      "roomId": "boardroom",
      "intro": "“I have ten minutes before a meeting about reducing meeting time.”",
      "questions": [
        {
          "id": "morgan-purpose",
          "label": "What was the meeting policy meant to improve?",
          "response": "“Handoffs. Work was getting stuck between studio, accounts and client approval. Written owners and short coordination calls were meant to make that visible. We should check whether they helped.”",
          "evidenceIds": [
            "e08"
          ],
          "assertions": [
            {
              "id": "morgan-valid",
              "sound": true,
              "kind": "valid-limitation",
              "text": "“Accepted-asset counts do not capture every useful contribution. Coordination, training and complex work can matter without increasing that count.”",
              "challengeEvidence": [],
              "challengeReply": "“That is a limitation of the count, not a defence of every meeting. If you have complete time, complexity and value records, show me. We do not currently have them.”",
              "concedeReply": "“Good. That also means my activity index cannot stand in for client value. We need to distinguish the measures.”",
              "challengeEffects": {
                "trust": -1,
                "power": 0
              },
              "concedeEffects": {
                "trust": 2,
                "power": 1
              }
            }
          ]
        },
        {
          "id": "morgan-headline",
          "label": "The comparison changes definitions. Will you correct the headline?",
          "requiresEvidence": [
            "e02",
            "e03"
          ],
          "response": "“I can change the wording before four. I need the correction to say what we know, not simply invert the original celebration.”",
          "assertions": [
            {
              "id": "morgan-strawman",
              "sound": false,
              "kind": "strawman",
              "text": "“So your answer is to stop measuring staff and hope everyone works harder?”",
              "challengeEvidence": [
                "e02",
                "e03",
                "e04"
              ],
              "challengeReply": "“Fair. You are asking for comparable measurement, not an absence of measurement. Bring the restated series and the separate acceptance count.”",
              "concedeReply": "“Then we appear to disagree about accountability,” Morgan says. Your actual objection has left the room.",
              "challengeEffects": {
                "trust": -1,
                "power": 2
              },
              "concedeEffects": {
                "trust": -1,
                "power": 0
              }
            }
          ]
        },
        {
          "id": "morgan-intent",
          "label": "Did you know the 47% comparison used different weights?",
          "requiresEvidence": [
            "e03"
          ],
          "response": "“I knew the model had changed. I did not check that the earlier period had been restated. That is my reporting responsibility. It is not evidence that I ordered records destroyed.”"
        },
        {
          "id": "morgan-private",
          "label": "What would you offer for a quiet correction?",
          "requiresEvidence": [
            "e03",
            "e04"
          ],
          "response": "“A formal measurement role, protected analysis time and a corrected internal pack. I would prefer the correction to contain less theatre than the launch. You would have influence. You would also own the next version.”",
          "effects": {
            "trust": -1,
            "power": 2
          }
        }
      ]
    },
    {
      "id": "naila",
      "name": "Naila Patel",
      "role": "Finance Controller",
      "roomId": "finance",
      "intro": "“The difference between approval and payment is approximately my entire job.”",
      "questions": [
        {
          "id": "naila-bonus",
          "label": "Show me the pilot bonus approval and its conditions.",
          "requiresAnyEvidence": [
            "e01",
            "e02"
          ],
          "response": "“Budget approval. Not a payroll instruction. An activity-index improvement of at least 25%, subject to a like-for-like review. Morgan and Rowan are in the eligible pool. So the incentive is real. Read the next sentence as well.”",
          "evidenceIds": [
            "e09"
          ]
        },
        {
          "id": "naila-payment",
          "label": "Was any bonus paid or released?",
          "requiresEvidence": [
            "e09"
          ],
          "response": "“No payment released. The reconciliation was held on Friday because the version codes differ. Not paying it does not prove everybody’s motives were pure. It tells you what happened to the money.”",
          "evidenceIds": [
            "e13"
          ]
        },
        {
          "id": "naila-meetings",
          "label": "Does accountability require keeping every new meeting?",
          "requiresAnyEvidence": [
            "e05",
            "e08"
          ],
          "response": "“We cannot return to nobody owning a handoff. I am tired of paying for confusion.”",
          "assertions": [
            {
              "id": "naila-dilemma",
              "sound": false,
              "kind": "false-dilemma",
              "text": "“We either keep all the new meetings or accept that nobody is accountable.”",
              "challengeEvidence": [
                "e08",
                "e05"
              ],
              "challengeReply": "“The policy already allows a written owner and an asynchronous update. We can test meeting formats while keeping those. I made the choice narrower than it is.”",
              "concedeReply": "“Then keep the calendar,” says Naila. The alternative never gets considered.",
              "challengeEffects": {
                "trust": 0,
                "power": 1
              },
              "concedeEffects": {
                "trust": 1,
                "power": 0
              }
            }
          ]
        },
        {
          "id": "naila-hold",
          "label": "What can be repaired before the hearing?",
          "requiresEvidence": [
            "e13"
          ],
          "response": "“Keep the payment hold, restate both windows under one definition and separate outcome reporting. Bonus conditions should not reward a change in units. You may quote that. Accurately, ideally.”"
        }
      ]
    },
    {
      "id": "theo",
      "name": "Theo Moss",
      "role": "Records & Systems Administrator",
      "roomId": "records",
      "intro": "“The machine has done exactly what it was scheduled to do. I am available to explain why that is not always reassuring.”",
      "questions": [
        {
          "id": "theo-policy",
          "label": "What is the retention rule for raw meeting logs?",
          "response": "“Thirty days for raw join-and-leave events. Weekly aggregates and definition versions stay for twelve months. Job audit logs stay for a year. That policy predates this pilot.”",
          "evidenceIds": [
            "e10"
          ]
        },
        {
          "id": "theo-log",
          "label": "Show the complete 02:10 cleanup log.",
          "requiresAnyEvidence": [
            "e10",
            "e12"
          ],
          "response": "“One hundred and eighty-one raw events, all from 3 October or earlier. Our comparison starts on 19 October. The actor was the scheduled service. The full record includes the parts that were outside the screenshot.”",
          "evidenceIds": [
            "e11"
          ]
        },
        {
          "id": "theo-request",
          "label": "Was Rowan’s cleanup request the same deletion?",
          "requiresAnyEvidence": [
            "e11",
            "e12"
          ],
          "response": "“No. Rowan asked to archive duplicate display snapshots, with the latest version and definitions retained. Different job, different objects. The word cleanup has proved regrettably versatile.”",
          "evidenceIds": [
            "e14"
          ]
        },
        {
          "id": "theo-certainty",
          "label": "Does a routine purge prove nobody did anything dishonest?",
          "requiresEvidence": [
            "e11"
          ],
          "response": "“No. It explains this purge. If you suspect another act, identify it and ask for its records. The service account is evidence about the recorded job, not a certificate for the moral character of everyone upstairs.”"
        },
        {
          "id": "theo-accuse",
          "label": "You helped destroy the pilot evidence.",
          "requiresEvidence": [
            "e12"
          ],
          "response": "“The full log gives dates, objects and an actor. The pilot records are still there. If you want to make that accusation, you should first read the evidence that distinguishes it from an ordinary scheduled purge.”",
          "setsFlags": [
            "accused_theo"
          ],
          "effects": {
            "trust": -3,
            "power": 0
          }
        },
        {
          "id": "theo-repair",
          "label": "Withdraw the accusation and identify what was actually deleted.",
          "requiresQuestions": [
            "theo-accuse"
          ],
          "requiresEvidence": [
            "e11"
          ],
          "response": "“Accepted. You can write ‘181 older raw events deleted under the scheduled rule’. It is less dramatic and has the advantage of describing the event.”",
          "clearsFlags": [
            "accused_theo"
          ],
          "effects": {
            "trust": 2,
            "power": 0
          }
        }
      ]
    }
  ],
  "evidence": [
    {
      "id": "e01",
      "title": "All-staff: productivity up 47%",
      "roomId": "reception",
      "type": "Email",
      "date": "2026-11-02 09:02",
      "source": "Morgan Vale → all Campaign Services staff",
      "provenance": "Original all-staff message, retained in the shared inbox.",
      "summary": "The headline and the claims leadership plans to defend.",
      "body": [
        "Subject: A measurable step forward",
        "Our pilot has increased productivity by 47%. The new coordination model is producing more useful work, and this afternoon we will discuss extending it and recognising the team’s contribution.",
        "Campaign Services: 19–23 October compared with 26–30 October. Boardroom, 16:00. Please bring questions in a constructive format."
      ],
      "limitations": "This message asserts a result. It is not the underlying measurement or evidence of causation."
    },
    {
      "id": "e02",
      "title": "Pilot dashboard export: ACT-1 / ACT-2",
      "roomId": "analytics",
      "type": "Dashboard export",
      "date": "2026-11-02 08:30",
      "source": "Activity Warehouse → weekly pilot dashboard",
      "provenance": "CSV exported by Rowan; period totals are reproduced from the warehouse. Definition codes are included.",
      "summary": "Raw activity counts and the reported 100 → 147 index.",
      "body": [
        "Scope: the same Campaign Services pilot team. Both windows contain five working days. A meeting attendance is one person attending one meeting; it is not a count of meetings or a duration.",
        "A closed task card is an internal workflow record. One card may cover several client assets, administrative work or no accepted output. Messages are logged work-channel messages.",
        "The export contains no complete labour-hour, complexity or client-value measure. Formula definitions are held in the ACT register."
      ],
      "table": {
        "columns": [
          "Measure",
          "19–23 Oct",
          "26–30 Oct"
        ],
        "rows": [
          [
            "Closed task cards",
            70,
            63
          ],
          [
            "Meeting attendances",
            15,
            23
          ],
          [
            "Logged work messages",
            150,
            150
          ],
          [
            "Reported activity index",
            100,
            147
          ],
          [
            "Definition code",
            "ACT-1",
            "ACT-2"
          ]
        ]
      },
      "limitations": "The index is not a direct count of accepted output. The definition code changes between the two columns."
    },
    {
      "id": "e03",
      "title": "ACT-2 change note: coordination weight",
      "roomId": "analytics",
      "type": "Versioned definition",
      "date": "2026-10-23 15:40; effective 26 Oct 06:00",
      "source": "Rowan Pike; Operations change register",
      "provenance": "Versioned memo with both formulas retained. Disclosed by Rowan after the dashboard codes are queried.",
      "discovery": "dialogue",
      "summary": "A meeting attendance now contributes three points instead of one.",
      "body": [
        "Reason for revision: coordination work is underrepresented in the existing activity score. Raise the weight of one logged meeting attendance from 1 to 3. Task-card and message weights are unchanged.",
        "ACT-1: index = closed task cards + meeting attendances + (logged work messages × 0.1). ACT-2: index = closed task cards + (meeting attendances × 3) + (logged work messages × 0.1).",
        "Comparisons spanning the change need a restated earlier period or an explicit break in the series. An activity score remains an activity score. It does not estimate client value.",
        "Approval of this change is recorded. This memo does not record what every recipient read or intended."
      ],
      "table": {
        "columns": [
          "Activity",
          "ACT-1 weight",
          "ACT-2 weight"
        ],
        "rows": [
          [
            "Closed task card",
            1,
            1
          ],
          [
            "Meeting attendance",
            1,
            3
          ],
          [
            "Logged work message",
            0.1,
            0.1
          ]
        ]
      },
      "limitations": "A documented weight change explains how the index can rise. It does not identify why accepted output changed or prove that the change was made to obtain a bonus."
    },
    {
      "id": "e04",
      "title": "Client acceptance ledger",
      "roomId": "studio",
      "type": "Delivery ledger",
      "date": "Exported 2026-11-02 08:15",
      "source": "Client approval register; maintained by June and Client Services",
      "provenance": "First-acceptance counts for the same pilot scope, using the same definition in both windows. Client sign-off records are retained.",
      "summary": "100 client-accepted assets became 88: a 12% drop in this throughput count.",
      "body": [
        "Count one unique campaign asset when the client first accepts it within the reporting window. Revisions of the same asset do not add another acceptance. The acceptance definition did not change.",
        "These are client assets, not the dashboard’s internal task cards. The periods and team scope match the pilot dashboard.",
        "This ledger does not measure the commercial value or difficulty of each asset, hours worked or contributions such as training. A fall in this count is not, by itself, a 12% fall in total productivity."
      ],
      "table": {
        "columns": [
          "Day",
          "19–23 Oct accepted",
          "26–30 Oct accepted"
        ],
        "rows": [
          [
            "Monday",
            20,
            20
          ],
          [
            "Tuesday",
            22,
            16
          ],
          [
            "Wednesday",
            19,
            15
          ],
          [
            "Thursday",
            21,
            18
          ],
          [
            "Friday",
            18,
            19
          ],
          [
            "TOTAL",
            100,
            88
          ]
        ]
      },
      "limitations": "Accepted throughput fell. The record alone does not tell you why, how much effort was used or whether all useful work fell."
    },
    {
      "id": "e05",
      "title": "Calendar audit beside the delivery series",
      "roomId": "analytics",
      "type": "Matched daily series",
      "date": "2026-11-02 09:05",
      "source": "Leila’s worksheet; calendar attendance audit + client acceptance ledger",
      "provenance": "Reproducible worksheet. Attendance and person-minute totals come from the retained calendar aggregates; acceptance totals match e04.",
      "summary": "More attendances, almost unchanged recorded meeting time, lower acceptance counts.",
      "body": [
        "The meeting number counts attendances, not events. Person-minutes add the duration attended by every participant. Declined and cancelled invitations are excluded.",
        "The additional coordination calls were generally shorter. Total recorded meeting time moved from 450 to 460 person-minutes. This does not measure preparation, interruptions or unrecorded conversations.",
        "No team was randomly assigned a meeting policy. Client approvals, workload and internal checks were not held constant."
      ],
      "table": {
        "columns": [
          "Window / day",
          "Attendances",
          "Person-minutes",
          "Accepted assets"
        ],
        "rows": [
          [
            "19 Oct · Mon",
            3,
            90,
            20
          ],
          [
            "20 Oct · Tue",
            3,
            90,
            22
          ],
          [
            "21 Oct · Wed",
            4,
            120,
            19
          ],
          [
            "22 Oct · Thu",
            2,
            60,
            21
          ],
          [
            "23 Oct · Fri",
            3,
            90,
            18
          ],
          [
            "Baseline total",
            15,
            450,
            100
          ],
          [
            "26 Oct · Mon",
            3,
            90,
            20
          ],
          [
            "27 Oct · Tue",
            4,
            100,
            16
          ],
          [
            "28 Oct · Wed",
            5,
            100,
            15
          ],
          [
            "29 Oct · Thu",
            6,
            90,
            18
          ],
          [
            "30 Oct · Fri",
            5,
            80,
            19
          ],
          [
            "Current total",
            23,
            460,
            88
          ]
        ]
      },
      "limitations": "A simultaneous change is not a controlled causal comparison. Small differences in recorded minutes do not prove meetings had no effects."
    },
    {
      "id": "e06",
      "title": "Marlow approval hold: the timestamped thread",
      "roomId": "reception",
      "type": "Client correspondence",
      "date": "26–30 October 2026",
      "source": "Marlow Brand Team ↔ Ari Bell",
      "provenance": "Full thread with the client’s hold notice and subsequent releases; produced after the acceptance drop is queried.",
      "discovery": "dialogue",
      "summary": "A client hold began before the extra chasing calls; twelve assets remained waiting on Friday.",
      "body": [
        "26 Oct, 08:15 — Client: “Please hold the 24 adaptations while the brand and legal teams confirm the new product claims. No further changes from studio until we return.”",
        "27 Oct, 09:10 — Ari: “Adding short daily approval chases with accounts and studio. Please keep the written owner and status update too.”",
        "29 Oct, 14:40 — Client releases 12 assets for final review. 30 Oct, 17:00 — The remaining 12 are still awaiting client guidance.",
        "The thread records a bottleneck and a response to it. It does not say every held asset would otherwise have been accepted that week."
      ],
      "limitations": "The hold is a plausible contributor and a reason for extra calls. Its exact contribution to the net output difference is not identified."
    },
    {
      "id": "e07",
      "title": "Internal quality sample temporarily paused",
      "roomId": "studio",
      "type": "Process note",
      "date": "2026-10-26 08:00",
      "source": "June Okello → production leads",
      "provenance": "Contemporaneous studio operations note. The client approval procedure remains unchanged.",
      "discovery": "dialogue",
      "summary": "A separate internal quality signal disappeared during the pilot window.",
      "body": [
        "Two reviewers are assigned to the asset-library migration this week. Pause the routine second-pass style sample, previously one asset in ten. Keep normal production checks and client approval.",
        "Record suspected errors in the rework queue. Resume the sample when reviewer cover returns. A blank quality-sample column must be shown as “not collected”, not “no defects”.",
        "Signed: June. Addendum: Please do not convert the empty column into a green tick. We have enough green things in the building."
      ],
      "limitations": "Paused sampling reduces what is known about quality. It neither proves that quality improved nor that defects caused the throughput decline."
    },
    {
      "id": "e08",
      "title": "What the coordination pilot was meant to do",
      "roomId": "boardroom",
      "type": "Pilot brief",
      "date": "2026-10-16 11:20",
      "source": "Morgan Vale; approved pilot scope",
      "provenance": "Original scope note predating both comparison windows. Morgan supplies it when the purpose of the policy is asked.",
      "discovery": "dialogue",
      "summary": "A legitimate coordination problem, with more than one way to keep accountability.",
      "body": [
        "Problem: handoffs between studio, accounts and client approval lack named owners. Some work sits in queues while each team believes another team is acting.",
        "Keep a named owner and a written status update for every client handoff. Use short calls where an unresolved dependency needs discussion; written asynchronous updates remain acceptable where they suffice.",
        "Useful work includes coordination, training and asset-library migration as well as client-approved assets. The pilot does not currently contain a comprehensive time, complexity or client-value measure.",
        "Review the meeting format after the pilot. The existence of a handoff problem does not establish that every new meeting solves it."
      ],
      "limitations": "This is a rationale and policy design, not evidence that the policy improved results. It does establish alternatives to “all meetings or no accountability”."
    },
    {
      "id": "e09",
      "title": "Pilot recognition pool: conditional approval",
      "roomId": "finance",
      "type": "Finance approval",
      "date": "2026-10-30 15:05",
      "source": "Naila Patel → division management",
      "provenance": "Complete signed budget approval, including the second-page conditions. Not a payment instruction.",
      "discovery": "dialogue",
      "summary": "A financial incentive exists. Approval and payment have different conditions.",
      "body": [
        "Approve a recognition pool equal to 2% of the eligible pilot payroll, conditional on an activity-index improvement of at least 25% on a like-for-like basis and verification of the source records.",
        "Morgan Vale and Rowan Pike are among the eligible managers. No individual payment may be released until Finance signs the comparison reconciliation.",
        "Where a definition changes, restate the periods before testing the threshold. Budget reservation is not payroll authorisation.",
        "This page has been read less frequently than its subject line."
      ],
      "limitations": "The document establishes an incentive and conditional budget approval. It does not establish payment, deceptive intent or fraud."
    },
    {
      "id": "e10",
      "title": "Retention policy R-30",
      "roomId": "records",
      "type": "Records policy",
      "date": "Effective 2026-06-03",
      "source": "Systems retention register",
      "provenance": "Versioned policy approved months before the October pilot; available in the records cabinet.",
      "summary": "Old raw attendance events are purged on a daily schedule; aggregates and definitions remain.",
      "body": [
        "Retain raw meeting join-and-leave events for 30 complete days. A daily scheduled job at 02:10 removes events older than the cutoff.",
        "Retain weekly calendar aggregates, activity-definition versions and dashboard exports for twelve months. Retain execution audit logs for one year.",
        "The retention job may delete raw attendance events. It is not authorised to delete client acceptance records or the current pilot aggregates.",
        "Schedule created: 3 June 2026. Changes to the schedule require a separate logged request."
      ],
      "limitations": "A policy alone does not prove a particular deletion followed it. Compare the policy with the actual job record."
    },
    {
      "id": "e11",
      "title": "The complete 02:10 job record",
      "roomId": "records",
      "type": "System execution log",
      "date": "2026-11-02 02:10",
      "source": "Retention service audit log",
      "provenance": "Full retained execution record exported by Theo. Includes actor, scope, cutoff and schedule origin, omitted from the cropped screenshot.",
      "discovery": "dialogue",
      "summary": "The observed purge removed older raw events; the October pilot records were outside its scope.",
      "body": [
        "Job: RETENTION_R30. Invocation: scheduled. Actor: svc_retention. Schedule created 3 June 2026; no schedule change recorded for this run.",
        "Deleted: 181 raw attendance events timestamped 3 October, 02:10 or earlier. No client ledger, weekly aggregate, metric definition or current pilot export was selected.",
        "Pilot windows begin 19 October and 26 October. Their raw events are newer than the cutoff; their aggregates and definitions remain available.",
        "Result: completed. This record describes this job. It does not establish the intentions behind every other decision in the company."
      ],
      "table": {
        "columns": [
          "Field",
          "Recorded value"
        ],
        "rows": [
          [
            "Invocation",
            "Scheduled service"
          ],
          [
            "Deleted object type",
            "Raw attendance event"
          ],
          [
            "Rows deleted",
            181
          ],
          [
            "Latest eligible timestamp",
            "3 Oct 2026, 02:10"
          ],
          [
            "Pilot start",
            "19 Oct 2026"
          ],
          [
            "Pilot aggregates / definitions",
            "Retained"
          ]
        ]
      },
      "limitations": "The recorded purge matches the retention rule. This does not certify universal innocence or rule out unrelated misconduct."
    },
    {
      "id": "e12",
      "title": "Leila’s cropped cleanup screenshot",
      "roomId": "analytics",
      "type": "Screenshot",
      "date": "Captured 2026-11-02 08:50",
      "source": "Leila’s crop of the Systems status page",
      "provenance": "A genuine crop of a genuine status line. It omits the object type, cutoff, actor and schedule history.",
      "discovery": "dialogue",
      "summary": "“Cleanup complete. 181 rows deleted. 02:10.” Enough to ask a question.",
      "body": [
        "Visible text: “02:10 — Cleanup complete. 181 rows deleted.”",
        "Leila’s annotation: “Before the bonus hearing. Convenient.”",
        "The screenshot does not show what was deleted, how old it was, who initiated the run or whether any pilot record was affected."
      ],
      "limitations": "The crop establishes that a deletion status appeared. It cannot identify the deleted records or establish a motive. The annotation is Leila’s inference."
    },
    {
      "id": "e13",
      "title": "Bonus reconciliation: payment held",
      "roomId": "finance",
      "type": "Payment-control record",
      "date": "2026-10-30 15:28; status confirmed 2 Nov 09:00",
      "source": "Finance reconciliation queue and payroll release register",
      "provenance": "The hold predates the Monday purge. Finance supplies both the reconciliation note and the absence of a release instruction.",
      "discovery": "dialogue",
      "summary": "No bonus was released; the definition mismatch was already awaiting review.",
      "body": [
        "Status: HOLD. Reason: pilot comparison uses ACT-1 for the earlier period and ACT-2 for the current period. Obtain a like-for-like restatement before applying the 25% threshold.",
        "Payroll release reference: none. Amount released from this pool: 0. Budget reservation remains conditional.",
        "The hold was entered on Friday at 15:28, before the Monday scheduled deletion. A person could still have an incentive without receiving money. This record establishes the payment status, not everyone’s state of mind."
      ],
      "limitations": "No payment is evidence about the payment. It is not proof that no attempted deception or other misconduct could exist."
    },
    {
      "id": "e14",
      "title": "Rowan’s full cleanup ticket",
      "roomId": "records",
      "type": "Service request",
      "date": "2026-10-30 16:12",
      "source": "Rowan Pike → Systems; ticket SYS-418",
      "provenance": "Complete request and object list, retained in the service desk. Separate from the R-30 raw-log job.",
      "discovery": "dialogue",
      "summary": "“Clean up” referred to duplicate screen snapshots, with definitions expressly retained.",
      "body": [
        "Request: “Before Monday’s review, please archive the duplicate pilot-screen snapshots from the shared display folder. Leave the latest export visible and retain the versioned definitions and old exports in the archive.”",
        "Objects: display snapshots only. Raw attendance store: not in scope. Client acceptance ledger: not in scope.",
        "Systems reply: “Scheduled display archive. No source-data deletion requested. The existing R-30 daily purge of raw attendance events older than 30 days continues as already configured.”",
        "An archive request can still deserve scrutiny. The complete ticket distinguishes this request from the purge in the screenshot."
      ],
      "limitations": "This ticket rebuts a specific claim that Rowan requested the observed raw-data deletion. It does not establish every participant’s intentions."
    }
  ],
  "claims": [
    {
      "id": "claim-output",
      "title": "“Productivity rose 47%, so we did more useful work.”",
      "prompt": "What does the headline actually establish?",
      "conclusions": [
        {
          "id": "output-up",
          "label": "The company produced 47% more useful work.",
          "detail": "Treat the reported index as direct evidence of improved output.",
          "kind": "overclaim",
          "confidence": "high"
        },
        {
          "id": "output-down",
          "label": "Overall productivity definitely fell by exactly 12%.",
          "detail": "Treat the accepted-asset count as a complete measure of all work and inputs.",
          "kind": "overclaim",
          "confidence": "high"
        },
        {
          "id": "output-bounded",
          "label": "The activity headline does not establish a 47% increase in useful work.",
          "detail": "Keep recorded activity, stable comparisons and accepted output distinct.",
          "kind": "bounded",
          "confidence": "high"
        },
        {
          "id": "output-useless",
          "label": "All performance measurement is meaningless.",
          "detail": "Reject measurement itself because this comparison is flawed.",
          "kind": "overclaim",
          "confidence": "high"
        }
      ],
      "alternatives": [
        {
          "id": "output-alt-all-lazy",
          "label": "The accepted-asset decline proves the entire team worked less hard.",
          "detail": "Infers effort without labour or complexity evidence.",
          "isPlausible": false
        },
        {
          "id": "output-alt-hidden",
          "label": "Coordination or more difficult work could matter without adding accepted assets.",
          "detail": "A legitimate limitation of the output count; it does not validate the 47% claim.",
          "isPlausible": true
        },
        {
          "id": "output-alt-fake",
          "label": "The raw activity counts must be fabricated because the headline is misleading.",
          "detail": "A flawed comparison does not itself show fabricated counts.",
          "isPlausible": false
        },
        {
          "id": "output-alt-weight",
          "label": "Activity can rise because its weights or recorded actions change, without an equivalent rise in client output.",
          "detail": "A measurement explanation, testable against the definitions and counts.",
          "isPlausible": true
        }
      ],
      "rules": {
        "correctConclusionId": "output-bounded",
        "acceptedConfidence": [
          "high",
          "medium"
        ],
        "minEvidence": 2,
        "validEvidencePairs": [
          [
            "e02",
            "e03"
          ],
          [
            "e02",
            "e04"
          ]
        ],
        "evidenceRoles": {
          "e01": [
            "claim_context"
          ],
          "e02": [
            "metric_measurement"
          ],
          "e03": [
            "independent_check",
            "definition"
          ],
          "e04": [
            "independent_check",
            "outcome"
          ],
          "e07": [
            "quality_limit"
          ],
          "e08": [
            "scope_limit"
          ]
        },
        "requiredRoles": [
          "metric_measurement",
          "independent_check"
        ],
        "relevantEvidence": [
          "e01",
          "e02",
          "e03",
          "e04",
          "e07",
          "e08"
        ],
        "insufficientFeedback": "Attach the measured index and something that checks its meaning: the definition change or an independently defined output count.",
        "overclaimFeedback": "The figures support a problem with the headline. They do not give a complete measure of overall productivity or prove the source counts are invented.",
        "supportedFeedback": "Supported. The +47% result mixes definitions. Under stable old weights the activity rise is 1%; under stable new weights it is about 13.1%. Accepted-asset throughput is separately 12% lower. None of those is a complete client-value measure."
      },
      "confidenceGuidance": "High confidence is appropriate for the narrow claim about what the evidence does not establish. Be less certain about all useful work, its value or effort."
    },
    {
      "id": "claim-meetings",
      "title": "“More meetings caused the output drop.”",
      "prompt": "Does the sequence identify the cause, and what else could explain it?",
      "conclusions": [
        {
          "id": "meetings-zero",
          "label": "Meetings definitely had no effect because recorded time barely changed.",
          "detail": "Treat person-minutes as a complete account of interruption and coordination effects.",
          "kind": "overclaim",
          "confidence": "high"
        },
        {
          "id": "meetings-bounded",
          "label": "The records show an association; they do not isolate meetings as the cause.",
          "detail": "Meetings may have effects, but other changes and the approval bottleneck need separation.",
          "kind": "bounded",
          "confidence": "high"
        },
        {
          "id": "meetings-cause",
          "label": "The new meetings definitely caused all of the decline.",
          "detail": "Infer causation and its full size from the two moving series.",
          "kind": "overclaim",
          "confidence": "high"
        },
        {
          "id": "meetings-client",
          "label": "The client approval hold explains exactly the entire 12% difference.",
          "detail": "Turn a plausible bottleneck into a complete causal estimate.",
          "kind": "overclaim",
          "confidence": "high"
        }
      ],
      "alternatives": [
        {
          "id": "meetings-alt-hold",
          "label": "Approval delays could reduce acceptances and prompt extra chasing calls.",
          "detail": "The hold begins before those calls; reverse direction and a common cause are plausible.",
          "isPlausible": true
        },
        {
          "id": "meetings-alt-only",
          "label": "The only options are all the new meetings or no accountability.",
          "detail": "The pilot brief already permits written ownership and asynchronous updates.",
          "isPlausible": false
        },
        {
          "id": "meetings-alt-order",
          "label": "The chart places meetings first, so they must be the cause.",
          "detail": "Visual order does not establish the causal sequence.",
          "isPlausible": false
        },
        {
          "id": "meetings-alt-process",
          "label": "Work mix and changed review capacity could also affect the result.",
          "detail": "The pilot did not hold those factors constant.",
          "isPlausible": true
        }
      ],
      "rules": {
        "correctConclusionId": "meetings-bounded",
        "acceptedConfidence": [
          "high",
          "medium"
        ],
        "minEvidence": 2,
        "validEvidencePairs": [
          [
            "e05",
            "e06"
          ],
          [
            "e05",
            "e07"
          ],
          [
            "e02",
            "e04",
            "e06"
          ]
        ],
        "evidenceRoles": {
          "e02": [
            "meeting_series"
          ],
          "e04": [
            "output_series"
          ],
          "e05": [
            "meeting_series",
            "output_series",
            "duration_limit"
          ],
          "e06": [
            "alternative_explanation",
            "sequence"
          ],
          "e07": [
            "alternative_explanation",
            "process_change"
          ],
          "e08": [
            "policy_options",
            "scope_limit"
          ]
        },
        "requiredRoles": [
          "meeting_series",
          "output_series",
          "alternative_explanation"
        ],
        "relevantEvidence": [
          "e02",
          "e04",
          "e05",
          "e06",
          "e07",
          "e08"
        ],
        "insufficientFeedback": "Cite the observed meeting and accepted-output series, plus a record that tests another explanation or the actual sequence.",
        "overclaimFeedback": "The chart does not isolate a cause. Nor do similar total minutes prove that meetings had no effect. The approval hold is a plausible contributor, not an exact estimate of the whole decline.",
        "supportedFeedback": "Supported. Extra chasing calls followed an approval hold; recorded attendances and duration also move differently. A defined meeting-format trial, with stable measures and tracked approvals, would give a better test."
      },
      "confidenceGuidance": "You can be confident that this comparison does not isolate a cause. That is different from being certain meetings helped, harmed or had no effect."
    },
    {
      "id": "claim-fraud",
      "title": "“Records were deleted before a bonus review. That proves fraud.”",
      "prompt": "What does this deletion establish about conduct or motive?",
      "conclusions": [
        {
          "id": "fraud-proven",
          "label": "Leadership deliberately destroyed pilot evidence to obtain bonuses.",
          "detail": "Supply an intention and purpose from timing, incentive and a cropped status line.",
          "kind": "contradicted",
          "confidence": "high"
        },
        {
          "id": "fraud-innocent",
          "label": "The routine purge proves nobody acted dishonestly in any part of the pilot.",
          "detail": "Extend one explained event into a verdict on every person and decision.",
          "kind": "overclaim",
          "confidence": "high"
        },
        {
          "id": "fraud-paid",
          "label": "The approval proves the bonus money was paid out.",
          "detail": "Treat a conditional budget approval as a payroll release.",
          "kind": "contradicted",
          "confidence": "high"
        },
        {
          "id": "fraud-bounded",
          "label": "The observed deletion does not establish deliberate fraud or its motive.",
          "detail": "The recorded purge fits an older retention rule and excludes the pilot period. Incentives still deserve scrutiny.",
          "kind": "bounded",
          "confidence": "high"
        }
      ],
      "alternatives": [
        {
          "id": "fraud-alt-payment",
          "label": "No payment proves nobody could have intended any deception.",
          "detail": "Payment status and intentions are different questions.",
          "isPlausible": false
        },
        {
          "id": "fraud-alt-title",
          "label": "The director’s title guarantees the explanation is true.",
          "detail": "A relevant record can support a claim; status alone cannot settle it.",
          "isPlausible": false
        },
        {
          "id": "fraud-alt-incentive",
          "label": "A real incentive can coexist with an unpaid bonus and a reporting error, without intent being established.",
          "detail": "The incentive justifies a question; the answer requires additional evidence.",
          "isPlausible": true
        },
        {
          "id": "fraud-alt-routine",
          "label": "The status line can be explained by scheduled retention of older raw events.",
          "detail": "Check the actual object types and cutoff against the policy.",
          "isPlausible": true
        }
      ],
      "rules": {
        "correctConclusionId": "fraud-bounded",
        "acceptedConfidence": [
          "high",
          "medium"
        ],
        "minEvidence": 2,
        "essentialEvidence": [
          "e11"
        ],
        "validEvidencePairs": [
          [
            "e11",
            "e10"
          ],
          [
            "e11",
            "e14"
          ]
        ],
        "evidenceRoles": {
          "e09": [
            "incentive"
          ],
          "e10": [
            "retention_context"
          ],
          "e11": [
            "actual_deletion"
          ],
          "e12": [
            "cropped_claim"
          ],
          "e13": [
            "payment_status",
            "intent_limit"
          ],
          "e14": [
            "retention_context",
            "request_context"
          ]
        },
        "requiredRoles": [
          "actual_deletion",
          "retention_context"
        ],
        "relevantEvidence": [
          "e09",
          "e10",
          "e11",
          "e12",
          "e13",
          "e14"
        ],
        "insufficientFeedback": "The cropped line needs the full execution log and context for the deletion. A bonus approval alone does not identify what was deleted or why.",
        "overclaimFeedback": "The full log excludes the pilot dates; the bonus approval is conditional. These records do not prove deliberate fraud. Explaining this purge also does not prove universal innocence.",
        "supportedFeedback": "Supported. The observed purge deleted older raw events under a pre-existing schedule. The pilot records remain. The financial incentive is real, but this evidence does not establish a dishonest intention or a released payment."
      },
      "confidenceGuidance": "High confidence can attach to “this evidence does not establish fraud”. It cannot attach to a claim that nobody could have acted dishonestly."
    }
  ],
  "hearing": {
    "title": "16:00 · The review",
    "intro": "Morgan has kept one slide open for your conclusion. The font size suggests a preference for brevity.",
    "reminder": "A political choice does not change what the documents support. You can correct an earlier accusation before entering.",
    "choices": [
      {
        "id": "policyRepair",
        "label": "Put a documented correction on the record.",
        "detail": "Restate the index, keep output separate, restore the quality sample and propose a limited meeting trial.",
        "stance": "repair"
      },
      {
        "id": "privateLeverage",
        "label": "Use the findings to negotiate a private correction.",
        "detail": "Seek a measurement role and protected analysis time in return for handling the correction inside the division.",
        "stance": "private"
      },
      {
        "id": "publicAccusation",
        "label": "Publicly accuse leadership of fraud.",
        "detail": "Claim the weights and deletion were a deliberate scheme to secure bonuses. The available records do not establish that.",
        "stance": "accuse"
      },
      {
        "id": "undercooked",
        "label": "Request a follow-up investigation without a verdict.",
        "detail": "Name what remains unresolved and ask for the specific records or test needed to settle it.",
        "stance": "defer"
      }
    ]
  },
  "endings": {
    "policyRepair": {
      "id": "policyRepair",
      "title": "A correction with owners",
      "summary": "The headline loses its certainty. The repair gains names and dates.",
      "body": [
        "The activity series will be restated under one definition. Accepted assets will remain a separate throughput measure. The internal quality sample will resume, and the meeting format will be tested with client approval delays tracked.",
        "Finance keeps the bonus release on hold until the comparable result is checked. Morgan accepts responsibility for the headline. Rowan remains responsible for the formula; June receives reviewer cover.",
        "You have improved the report and made several people less comfortable with you. The minutes record the first part."
      ],
      "effects": {
        "trust": 3,
        "power": 5
      },
      "closing": "The future is still measurable. The units have been attached."
    },
    "privateLeverage": {
      "id": "privateLeverage",
      "title": "A quieter seat at the table",
      "summary": "You gain influence over the correction. The public explanation gets smaller.",
      "body": [
        "Morgan agrees to a corrected internal pack, a formal measurement remit and protected analysis time. Finance’s verification requirement remains.",
        "The company avoids a public confrontation. Your colleagues get a better process, but some wonder why the decisive conversation happened without them.",
        "The findings remain the same. Your relationship to them now comes with a calendar allocation."
      ],
      "effects": {
        "trust": -3,
        "power": 9
      },
      "closing": "You get the mandate. The company gets to forget why it needed one."
    },
    "publicAccusation": {
      "id": "publicAccusation",
      "title": "A stronger allegation than the evidence",
      "summary": "The room debates your accusation instead of the broken comparison.",
      "body": [
        "You say fraud. Theo supplies the retained pilot records and the older cutoff. Naila supplies the payment hold. They have not disproved every possible wrongdoing; they have disproved parts of the story you chose to tell.",
        "The flawed 47% headline still needs correction. Your unsupported motive claim gives leadership an easier argument to win.",
        "A formal review is requested. Your statement will be included, with its confidence intact."
      ],
      "effects": {
        "trust": -8,
        "power": -5
      },
      "closing": "The strongest fact in the room was not the loudest sentence."
    },
    "undercooked": {
      "id": "undercooked",
      "title": "Questions entered into the minutes",
      "summary": "The review records limits instead of pretending the case is finished.",
      "body": [
        "The board receives a list of unresolved questions and the next records or comparison needed. You make no final claim about a cause or a motive you cannot support.",
        "A careful request can protect credibility. It also leaves leadership room to proceed while the follow-up is arranged. If you arrived with unsupported conclusions, those remain open rather than becoming facts by repetition.",
        "The next review is booked. Somebody calls this progress, and this time they have at least specified what is moving."
      ],
      "effects": {
        "trust": 1,
        "power": -1
      },
      "closing": "The case remains open. So does the calendar invitation."
    }
  },
  "reasoningNotes": [
    {
      "id": "measurement",
      "title": "Check the units before the percentage.",
      "body": "Ask what was counted, whether definitions stayed fixed and whether the measure supports the claim being made."
    },
    {
      "id": "alternatives",
      "title": "Try to break your preferred explanation.",
      "body": "A useful alternative is one that could explain the observed facts and could be checked. It is not an excuse to treat every story as equally likely."
    },
    {
      "id": "authority",
      "title": "A job title is context, not a complete argument.",
      "body": "Relevant expertise and accountable records can be reasons to take a claim seriously. They do not make a stronger conclusion follow automatically."
    },
    {
      "id": "confidence",
      "title": "Be precise about the uncertainty.",
      "body": "“These records do not establish fraud” can be well supported while “there was no wrongdoing anywhere” remains unsupported."
    }
  ],
  "calculations": {
    "baselineACT1": "70 + (15 × 1) + (150 × 0.1) = 100",
    "currentACT2": "63 + (23 × 3) + (150 × 0.1) = 147",
    "publishedChange": "(147 − 100) ÷ 100 = 47%",
    "constantACT1": "Current ACT-1 = 63 + 23 + 15 = 101; 100 → 101 = +1%.",
    "constantACT2": "Baseline ACT-2 = 70 + 45 + 15 = 130; 130 → 147 = +13.0769%.",
    "acceptedThroughput": "(88 − 100) ÷ 100 = −12%. This is the accepted-asset count, not a complete productivity measure."
  }
};
