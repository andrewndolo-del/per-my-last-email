const STORY_DATA = {
  "banking": {
    "subject": "A few small changes before the flight",
    "from": "Chad · Managing Director",
    "role": "VP of Leveraged Synergies",
    "kicker": "MONDAY · 08:47 · ACTION REQUIRED",
    "body": [
      "Client wants the revised valuation before 7. Full deck, all sensitivities. Assume the numbers are fine; we just need the presentation to look confident. Let me know if there are any issues. Preferably after delivery."
    ],
    "choices": [
      {
        "id": "promise",
        "label": "Promise the whole deck by 7",
        "detail": "On it. Full deck in your inbox before take-off.",
        "immediate": "Chad sends a thumbs-up. Your evening now belongs to an airline timetable.",
        "outcome": "Re: Full deck before take-off",
        "seedEffects": {
          "g1": 5,
          "g2": 10,
          "g3": -12,
          "g4": -3
        },
        "leverage": 0,
        "quality": 45,
        "callback": {
          "subject": "RE: A few small changes before the flight",
          "body": [
            "Your 07:00 promise is now the department's standard turnaround. The fee stayed exactly where it was."
          ],
          "choices": [
            {
              "label": "Deliver the full deck yourself",
              "detail": "Keep the original promise; personally verify the remaining pages.",
              "effects": {
                "g1": 8,
                "g2": 8,
                "g3": -18,
                "g4": 5
              },
              "outcome": "The deck lands. So does another midnight request. Reliability has become your most expensive habit.",
              "quality": 55,
              "leverage": 0,
              "id": "banking_promise_1"
            },
            {
              "label": "Flag the unverified pages now",
              "detail": "Send the checked section and explicitly mark the rest as pending.",
              "effects": {
                "g1": -5,
                "g2": -10,
                "g3": 8,
                "g4": 15
              },
              "outcome": "Chad has to explain the caveat. You have to survive Chad. At least the client knows which numbers are checked.",
              "quality": 85,
              "leverage": 1,
              "id": "banking_promise_2"
            }
          ],
          "closing": "Your time was available. Management took that literally."
        }
      },
      {
        "id": "clarify",
        "label": "Ask which decision the deck must support",
        "detail": "Which three questions must the client answer tomorrow? I can verify those numbers first and flag the rest.",
        "immediate": "Chad calls this a lot of questions. He answers two of them.",
        "outcome": "Decision questions and verified figures",
        "seedEffects": {
          "g1": -5,
          "g2": -8,
          "g3": 5,
          "g4": 12
        },
        "leverage": 1,
        "quality": 80,
        "callback": {
          "subject": "RE: A few small changes before the flight",
          "body": [
            "The verified figures held up. The committee asks why the other 61 pages were necessary. Chad says they were your idea."
          ],
          "choices": [
            {
              "label": "Show the signed-off decision questions",
              "detail": "Use the agreed brief to defend the smaller, checked answer.",
              "effects": {
                "g1": 5,
                "g2": -5,
                "g3": 5,
                "g4": 12
              },
              "outcome": "The room spends ten minutes on the decision and twenty on who asked for the extra pages.",
              "quality": 90,
              "leverage": 1,
              "id": "banking_clarify_1"
            },
            {
              "label": "Add the requested appendix overnight",
              "detail": "Keep the verified core, then absorb the extra work to protect Chad.",
              "effects": {
                "g1": 8,
                "g2": 10,
                "g3": -15,
                "g4": 5
              },
              "outcome": "The evidence survives. Your evening does not. Chad describes the result as a team effort.",
              "quality": 60,
              "leverage": 0,
              "id": "banking_clarify_2"
            }
          ],
          "closing": "The figures had witnesses."
        }
      },
      {
        "id": "limit",
        "label": "Commit to the summary; move the appendix",
        "detail": "I can deliver a checked executive summary by 7. The full appendix follows at noon.",
        "immediate": "The deadline survives. The promise becomes smaller. Chad treats this as a personal development opportunity.",
        "outcome": "Agreed: summary at 7, appendix at noon",
        "seedEffects": {
          "g1": 0,
          "g2": -5,
          "g3": 8,
          "g4": 5
        },
        "leverage": 1,
        "quality": 75,
        "callback": {
          "subject": "RE: A few small changes before the flight",
          "body": [
            "The client used the summary. One appendix question had to wait. You can defend the delay, if someone lets you finish."
          ],
          "choices": [
            {
              "label": "Keep the agreed noon deadline",
              "detail": "Answer the appendix question at the promised time.",
              "effects": {
                "g1": -4,
                "g2": -8,
                "g3": 10,
                "g4": 10
              },
              "outcome": "The answer arrives at noon. The world continues. Chad calls it a near miss.",
              "quality": 85,
              "leverage": 0,
              "id": "banking_limit_1"
            },
            {
              "label": "Bring the missing appendix forward",
              "detail": "Drop the planned review slot and finish the extra analysis now.",
              "effects": {
                "g1": 6,
                "g2": 10,
                "g3": -12,
                "g4": -5
              },
              "outcome": "The answer arrives early, with less checking. Nobody praises the risk you quietly accepted.",
              "quality": 50,
              "leverage": 0,
              "id": "banking_limit_2"
            }
          ],
          "closing": "A smaller promise is still a promise."
        }
      }
    ]
  },
  "bigtech": {
    "subject": "Small AI moment for Friday's demo",
    "from": "Devon · VP, Product",
    "role": "Staff Growth Alignment Lead",
    "kicker": "MONDAY · 08:47 · ACTION REQUIRED",
    "body": [
      "The CEO has mentioned an AI launch to investors. We have a search box and four days. Please work backwards from the announcement. Engineering can help with the details."
    ],
    "choices": [
      {
        "id": "promise",
        "label": "Commit to a public launch",
        "detail": "We will have something live for Friday. I'll coordinate the teams.",
        "immediate": "Your message becomes a screenshot in the board deck. Nobody asks about the plural in teams.",
        "outcome": "Friday public launch commitment",
        "seedEffects": {
          "g1": 8,
          "g2": 5,
          "g3": -10,
          "g4": -5
        },
        "leverage": 0,
        "quality": 45,
        "callback": {
          "subject": "RE: Small AI moment for Friday's demo",
          "body": [
            "The public launch date now has your name beneath it. The demo works. Support would like a word about everyone else."
          ],
          "choices": [
            {
              "label": "Keep the public launch on schedule",
              "detail": "Release broadly and put the team on standby.",
              "effects": {
                "g1": 10,
                "g2": -8,
                "g3": -15,
                "g4": -10
              },
              "outcome": "The launch graph rises. So does the incident channel. Support has renamed Friday.",
              "quality": 40,
              "leverage": 0,
              "id": "bigtech_promise_1"
            },
            {
              "label": "Convert the launch into a controlled beta",
              "detail": "Limit access and correct the public language.",
              "effects": {
                "g1": -8,
                "g2": 5,
                "g3": 5,
                "g4": 12
              },
              "outcome": "The beta is useful. The wording correction is less popular. Your rollback button finally has company.",
              "quality": 85,
              "leverage": 1,
              "id": "bigtech_promise_2"
            }
          ],
          "closing": "The announcement shipped ahead of the product."
        }
      },
      {
        "id": "clarify",
        "label": "Offer an internal demo with explicit limits",
        "detail": "We can show an internal prototype on Friday. Customer release follows testing, cost checks and security review.",
        "immediate": "Devon deletes the word launch from one slide. There are seventeen copies of the deck.",
        "outcome": "Internal prototype; release conditions attached",
        "seedEffects": {
          "g1": -5,
          "g2": -5,
          "g3": 8,
          "g4": 10
        },
        "leverage": 1,
        "quality": 80,
        "callback": {
          "subject": "RE: Small AI moment for Friday's demo",
          "body": [
            "The prototype is ready. Investor Relations asks why they cannot call it launched. Your Monday email is inconveniently precise."
          ],
          "choices": [
            {
              "label": "Keep it explicitly a prototype",
              "detail": "Demo the capability and show the release conditions.",
              "effects": {
                "g1": -5,
                "g2": 10,
                "g3": 8,
                "g4": 12
              },
              "outcome": "The CEO has something to show. Investor Relations has one less adjective.",
              "quality": 90,
              "leverage": 0,
              "id": "bigtech_clarify_1"
            },
            {
              "label": "Open the prototype to a few customers",
              "detail": "Expand the pilot with a named owner and a strict access list.",
              "effects": {
                "g1": 8,
                "g2": -5,
                "g3": -8,
                "g4": 5
              },
              "outcome": "A few customers get early access. The team gets a weekend rota. Limited is doing a great deal of work here.",
              "quality": 65,
              "leverage": 0,
              "id": "bigtech_clarify_2"
            }
          ],
          "closing": "The word prototype survived the meeting."
        }
      },
      {
        "id": "limit",
        "label": "Ship one narrow customer improvement",
        "detail": "We can improve search suggestions for a small test group. One useful feature, with a rollback if it misbehaves.",
        "immediate": "The scope fits the week. The announcement has to lose three adjectives.",
        "outcome": "Limited search pilot and rollback plan",
        "seedEffects": {
          "g1": 0,
          "g2": 8,
          "g3": -4,
          "g4": 5
        },
        "leverage": 1,
        "quality": 75,
        "callback": {
          "subject": "RE: Small AI moment for Friday's demo",
          "body": [
            "The test group gets a working improvement. The CEO asks where the autonomous agent went. You point to the actual users."
          ],
          "choices": [
            {
              "label": "Show what the test users actually did",
              "detail": "Use the pilot results and keep the feature narrow.",
              "effects": {
                "g1": -3,
                "g2": 12,
                "g3": 8,
                "g4": 10
              },
              "outcome": "The feature is useful and the demo is short. Devon requests a more ambitious name.",
              "quality": 90,
              "leverage": 1,
              "id": "bigtech_limit_1"
            },
            {
              "label": "Expand the demo for executive effect",
              "detail": "Build a broader scripted demonstration without calling it a public release.",
              "effects": {
                "g1": 8,
                "g2": -10,
                "g3": -10,
                "g4": -4
              },
              "outcome": "The room likes it. Engineering inherits a screenshot of a feature that does not quite exist yet.",
              "quality": 50,
              "leverage": 0,
              "id": "bigtech_limit_2"
            }
          ],
          "closing": "Someone used the thing. A promising start."
        }
      }
    ]
  },
  "consulting": {
    "subject": "Let's make the numbers tell a clearer story",
    "from": "Arthur · Senior Partner",
    "role": "Engagement Manager, Transformation",
    "kicker": "MONDAY · 08:47 · ACTION REQUIRED",
    "body": [
      "We need a confident recommendation for Friday's steering committee. Client data is still pending. The answer should ideally support Phase 2. Please avoid alarming anyone with too many caveats."
    ],
    "choices": [
      {
        "id": "promise",
        "label": "Promise a decisive recommendation",
        "detail": "Understood. We will give the committee a clear answer on Friday.",
        "immediate": "Arthur says excellent. The spreadsheet remains empty, but now with conviction.",
        "outcome": "Friday recommendation commitment",
        "seedEffects": {
          "g1": 5,
          "g2": 10,
          "g3": -8,
          "g4": -8
        },
        "leverage": 0,
        "quality": 45,
        "callback": {
          "subject": "RE: Let's make the numbers tell a clearer story",
          "body": [
            "The CFO asks where the regional numbers came from. Your confidence is in the meeting notes. Your source data is not."
          ],
          "choices": [
            {
              "label": "Present estimates as provisional",
              "detail": "Correct the certainty and explain the assumptions in the room.",
              "effects": {
                "g1": -8,
                "g2": -10,
                "g3": 15,
                "g4": 5
              },
              "outcome": "The recommendation gets smaller under questioning. The embarrassment is finite; the audit trail is not.",
              "quality": 80,
              "leverage": 1,
              "id": "consulting_promise_1"
            },
            {
              "label": "Delay the recommendation one day",
              "detail": "Ask for the missing source data before committing to the numbers.",
              "effects": {
                "g1": -10,
                "g2": -8,
                "g3": 10,
                "g4": 8
              },
              "outcome": "Arthur loses a day. You lose a little favour. The client gets figures with an identifiable birthplace.",
              "quality": 75,
              "leverage": 0,
              "id": "consulting_promise_2"
            }
          ],
          "closing": "Confidence became a deliverable."
        }
      },
      {
        "id": "clarify",
        "label": "Send assumptions for client sign-off",
        "detail": "I will circulate a provisional model with assumptions marked, so the client can confirm what we can safely conclude.",
        "immediate": "The client adds four corrections. Arthur adds one: make it look less provisional.",
        "outcome": "Client-reviewed assumptions log",
        "seedEffects": {
          "g1": -5,
          "g2": -5,
          "g3": 10,
          "g4": -3
        },
        "leverage": 1,
        "quality": 80,
        "callback": {
          "subject": "RE: Let's make the numbers tell a clearer story",
          "body": [
            "The assumptions have names beside them. The CFO challenges one, which is now a discussion rather than a revelation."
          ],
          "choices": [
            {
              "label": "Keep the disputed assumption visible",
              "detail": "Show how the recommendation changes if the number is wrong.",
              "effects": {
                "g1": 3,
                "g2": -5,
                "g3": 15,
                "g4": -5
              },
              "outcome": "The committee argues about a real uncertainty. Arthur would have preferred a more confident font.",
              "quality": 90,
              "leverage": 1,
              "id": "consulting_clarify_1"
            },
            {
              "label": "Drop the disputed section",
              "detail": "Present only the part everyone has signed off.",
              "effects": {
                "g1": -7,
                "g2": 5,
                "g3": 8,
                "g4": 8
              },
              "outcome": "The meeting runs smoothly. One decision moves to next week. Certainty has reduced the scope of the answer.",
              "quality": 75,
              "leverage": 0,
              "id": "consulting_clarify_2"
            }
          ],
          "closing": "The footnotes earned their fee."
        }
      },
      {
        "id": "limit",
        "label": "Narrow the recommendation to verified findings",
        "detail": "We can recommend the steps supported by existing evidence and set a dated decision for the rest.",
        "immediate": "The presentation gets shorter. Arthur worries this will affect the perceived weight of the work.",
        "outcome": "Verified findings and deferred decisions",
        "seedEffects": {
          "g1": -10,
          "g2": -8,
          "g3": 12,
          "g4": 10
        },
        "leverage": 1,
        "quality": 75,
        "callback": {
          "subject": "RE: Let's make the numbers tell a clearer story",
          "body": [
            "The committee approves a smaller first step. Phase 2 is smaller too. Your recommendation survived contact with the evidence."
          ],
          "choices": [
            {
              "label": "Defend the smaller first phase",
              "detail": "Show the evidence and the test needed before expansion.",
              "effects": {
                "g1": -5,
                "g2": -5,
                "g3": 15,
                "g4": 10
              },
              "outcome": "The client buys less work and a clearer answer. Arthur needs a moment with the revenue forecast.",
              "quality": 90,
              "leverage": 0,
              "id": "consulting_limit_1"
            },
            {
              "label": "Offer a conditional Phase 2 option",
              "detail": "Reserve capacity for a larger phase, with a go/no-go after data review.",
              "effects": {
                "g1": 10,
                "g2": 10,
                "g3": 5,
                "g4": -12
              },
              "outcome": "The option keeps the commercial door open. It also keeps your team pencilled into two projects.",
              "quality": 70,
              "leverage": 0,
              "id": "consulting_limit_2"
            }
          ],
          "closing": "The answer was smaller than the invoice hoped."
        }
      }
    ]
  },
  "comms": {
    "subject": "A tiny addition to the approved scope",
    "from": "Miriam · Client Marketing Director",
    "role": "Group Creative Account Director",
    "kicker": "MONDAY · 08:47 · ACTION REQUIRED",
    "body": [
      "Everyone loves the film. Could we just get twelve social cutdowns by Friday? Same footage, so I assume it's straightforward. The media slots are already booked. Thanks for being such a flexible partner."
    ],
    "choices": [
      {
        "id": "promise",
        "label": "Say yes and absorb the work",
        "detail": "Of course. We'll get all twelve over before Friday.",
        "immediate": "Miriam replies with a heart. Studio replies with a meeting invitation.",
        "outcome": "Of course. All twelve before Friday.",
        "seedEffects": {
          "g1": 12,
          "g2": -5,
          "g3": -15,
          "g4": -10
        },
        "leverage": 0,
        "quality": 45,
        "callback": {
          "subject": "RE: A tiny addition to the approved scope",
          "body": [
            "Miriam forwards your Monday promise: twelve cutdowns, same fee. Finance would like to know which part of the heart emoji is billable."
          ],
          "choices": [
            {
              "label": "Keep the promise and fund freelance help",
              "detail": "Buy outside capacity from the agency margin to deliver all twelve.",
              "effects": {
                "g1": 10,
                "g2": 5,
                "g3": -12,
                "g4": -8
              },
              "outcome": "The files arrive. The extra editor is paid. Your margin takes the hit you forgot to quote on Monday.",
              "quality": 65,
              "leverage": 0,
              "id": "comms_promise_1"
            },
            {
              "label": "Renegotiate before the exports start",
              "detail": "Own the overpromise and offer three cuts today, nine after a paid extension.",
              "effects": {
                "g1": -15,
                "g2": 8,
                "g3": 15,
                "g4": 10
              },
              "outcome": "The client is angry about the change. Studio is relieved someone has finally changed something.",
              "quality": 85,
              "leverage": 1,
              "id": "comms_promise_2"
            }
          ],
          "closing": "Monday wrote a cheque in somebody else’s evenings."
        }
      },
      {
        "id": "clarify",
        "label": "Send a cost and deadline for all twelve",
        "detail": "We can add the twelve cutdowns. I'll send the change estimate and production schedule for approval today.",
        "immediate": "Miriam asks whether partnership really needs paperwork. The editor asks whether rent accepts partnership.",
        "outcome": "Change estimate for twelve cutdowns",
        "seedEffects": {
          "g1": -8,
          "g2": 3,
          "g3": 10,
          "g4": 5
        },
        "leverage": 1,
        "quality": 80,
        "callback": {
          "subject": "RE: A tiny addition to the approved scope",
          "body": [
            "The extra work has a price and an approval trail. Procurement still has questions. At least they are questions about paying."
          ],
          "choices": [
            {
              "label": "Wait for written approval",
              "detail": "Keep the twelve cutdowns ready to schedule; hold production until the change is approved.",
              "effects": {
                "g1": -10,
                "g2": 3,
                "g3": 12,
                "g4": 8
              },
              "outcome": "Procurement complains about the deadline it has been sitting on. The work stays billable.",
              "quality": 85,
              "leverage": 1,
              "id": "comms_clarify_1"
            },
            {
              "label": "Start three priority cuts at risk",
              "detail": "Protect the most important media slots while approval catches up.",
              "effects": {
                "g1": 10,
                "g2": 0,
                "g3": -10,
                "g4": -6
              },
              "outcome": "Three placements are covered. The other nine remain a commercial conversation. Finance notes the exception.",
              "quality": 65,
              "leverage": 0,
              "id": "comms_clarify_2"
            }
          ],
          "closing": "The scope had a price. A small administrative miracle."
        }
      },
      {
        "id": "limit",
        "label": "Offer three priority cuts within the fee",
        "detail": "We can cover three priority cuts in the current scope. Please rank the placements; we'll cost the remaining nine separately.",
        "immediate": "The media team has to make a choice. You have accidentally introduced strategy.",
        "outcome": "Three priority cuts; nine separately costed",
        "seedEffects": {
          "g1": -5,
          "g2": 5,
          "g3": 8,
          "g4": 3
        },
        "leverage": 1,
        "quality": 75,
        "callback": {
          "subject": "RE: A tiny addition to the approved scope",
          "body": [
            "The three priority placements are ready. Someone asks where the other nine went. Your Monday email has a numbered answer."
          ],
          "choices": [
            {
              "label": "Hold the three-cut agreement",
              "detail": "Deliver the agreed priorities and quote the rest.",
              "effects": {
                "g1": -8,
                "g2": 5,
                "g3": 12,
                "g4": 10
              },
              "outcome": "The client forwards your email to the media team. For once, the attachment contains the answer.",
              "quality": 90,
              "leverage": 1,
              "id": "comms_limit_1"
            },
            {
              "label": "Swap one priority for a late request",
              "detail": "Keep the total at three but reopen one completed edit.",
              "effects": {
                "g1": 8,
                "g2": -5,
                "g3": -8,
                "g4": -5
              },
              "outcome": "The new request fits because something else comes out. A revolutionary concept, briefly resented by everyone.",
              "quality": 70,
              "leverage": 0,
              "id": "comms_limit_2"
            }
          ],
          "closing": "Three meant three. Several people needed this explained."
        }
      }
    ]
  },
  "vc": {
    "subject": "Closing tonight. Apparently.",
    "from": "Devon · Investment Associate",
    "role": "General Partner, Vibe & Thesis",
    "kicker": "MONDAY · 08:47 · ACTION REQUIRED",
    "body": [
      "The founder says three funds are in. Two are names we have heard of. We have a deck, a revenue chart and ninety minutes. Should I tell them we're good for the full cheque?"
    ],
    "choices": [
      {
        "id": "promise",
        "label": "Signal the full allocation",
        "detail": "Tell them we want the allocation. We can finish diligence before the paperwork.",
        "immediate": "The founder adds your logo to the round announcement. The paperwork has gained a head start.",
        "outcome": "Allocation indicated, diligence pending",
        "seedEffects": {
          "g1": -12,
          "g2": 10,
          "g3": -5,
          "g4": -10
        },
        "leverage": 0,
        "quality": 45,
        "callback": {
          "subject": "RE: Closing tonight. Apparently.",
          "body": [
            "The revenue chart was one customer. The founder says you were comfortable on Monday. You were comfortable with a chart."
          ],
          "choices": [
            {
              "label": "Reduce the cheque after diligence",
              "detail": "Explain the customer concentration and resize the proposed investment.",
              "effects": {
                "g1": -8,
                "g2": -10,
                "g3": 10,
                "g4": 15
              },
              "outcome": "The founder dislikes the smaller cheque. Your investment committee dislikes the larger risk. You have a useful disagreement.",
              "quality": 80,
              "leverage": 1,
              "id": "vc_promise_1"
            },
            {
              "label": "Withdraw the indication",
              "detail": "Own the premature signal and keep the capital.",
              "effects": {
                "g1": 15,
                "g2": -15,
                "g3": 5,
                "g4": 12
              },
              "outcome": "The logo comes off the announcement. Your Monday enthusiasm remains in the forwarded thread.",
              "quality": 70,
              "leverage": 0,
              "id": "vc_promise_2"
            }
          ],
          "closing": "The cheque took longer to write than the tweet."
        }
      },
      {
        "id": "clarify",
        "label": "Make the offer conditional on customer checks",
        "detail": "We can consider the allocation after customer calls and contract review. Please send the documents today.",
        "immediate": "The deadline becomes tomorrow. Urgency appears to be a renewable resource.",
        "outcome": "Customer checks required before commitment",
        "seedEffects": {
          "g1": 0,
          "g2": -5,
          "g3": 8,
          "g4": 10
        },
        "leverage": 1,
        "quality": 80,
        "callback": {
          "subject": "RE: Closing tonight. Apparently.",
          "body": [
            "The customer calls expose a concentration risk. The price is still ambitious. Your conditions give you somewhere to stand."
          ],
          "choices": [
            {
              "label": "Make a smaller conditional offer",
              "detail": "Cap exposure and require evidence that the customer stays.",
              "effects": {
                "g1": -8,
                "g2": 5,
                "g3": 12,
                "g4": 12
              },
              "outcome": "You still take risk. This time it has a size, a condition and a name in the minutes.",
              "quality": 90,
              "leverage": 1,
              "id": "vc_clarify_1"
            },
            {
              "label": "Pass after the customer review",
              "detail": "Explain the concentration risk and decline the round.",
              "effects": {
                "g1": 12,
                "g2": -8,
                "g3": 10,
                "g4": 8
              },
              "outcome": "You keep the capital. The company might still succeed without you, an indignity venture capital must occasionally endure.",
              "quality": 80,
              "leverage": 0,
              "id": "vc_clarify_2"
            }
          ],
          "closing": "The conditions survived the enthusiasm."
        }
      },
      {
        "id": "limit",
        "label": "Decline this timetable and leave the door open",
        "detail": "We cannot complete the work tonight. If the round is still open after customer review, we would like to continue.",
        "immediate": "Devon worries you will miss the next great company. You agree that missing things is part of due diligence.",
        "outcome": "Passed on deadline; open to verified follow-up",
        "seedEffects": {
          "g1": 12,
          "g2": -10,
          "g3": 5,
          "g4": 5
        },
        "leverage": 1,
        "quality": 75,
        "callback": {
          "subject": "RE: Closing tonight. Apparently.",
          "body": [
            "One rival fund joined. Another is still reviewing. You kept the capital, and now have to explain that decision without pretending the risk vanished."
          ],
          "choices": [
            {
              "label": "Reopen diligence without chasing the price",
              "detail": "Ask for current contracts and keep the original conditions.",
              "effects": {
                "g1": -5,
                "g2": 5,
                "g3": 10,
                "g4": 10
              },
              "outcome": "The process reopens. The valuation has not become sensible merely because someone else paid it.",
              "quality": 85,
              "leverage": 1,
              "id": "vc_limit_1"
            },
            {
              "label": "Hold the pass",
              "detail": "Keep the money for a deal the fund can properly assess.",
              "effects": {
                "g1": 12,
                "g2": -8,
                "g3": 5,
                "g4": 10
              },
              "outcome": "Devon updates the missed-deals spreadsheet. Nobody maintains an equivalent list of mistakes you avoided.",
              "quality": 80,
              "leverage": 0,
              "id": "vc_limit_2"
            }
          ],
          "closing": "Capital preserved. FOMO unresolved."
        }
      }
    ]
  },
  "entertainment": {
    "subject": "Very minor location preference",
    "from": "Ari · Talent Agent",
    "role": "SVP of Packaging & IP",
    "kicker": "MONDAY · 08:47 · ACTION REQUIRED",
    "body": [
      "He loves the script. One tiny thing: Paris. The whole shoot. He also sees himself as an executive producer. We'd hate for geography to get in the way of the art."
    ],
    "choices": [
      {
        "id": "promise",
        "label": "Promise Paris to keep the star",
        "detail": "We can make Paris work. Let's keep the package together.",
        "immediate": "The agent calls you a visionary. The line producer asks which budget version you were looking at.",
        "outcome": "Paris commitment sent to agent",
        "seedEffects": {
          "g1": 10,
          "g2": 12,
          "g3": -15,
          "g4": -3
        },
        "leverage": 0,
        "quality": 45,
        "callback": {
          "subject": "RE: Very minor location preference",
          "body": [
            "The location promise is now attached to the star's availability. Finance has attached a number to it. The two attachments do not get along."
          ],
          "choices": [
            {
              "label": "Trade other production spend for Paris",
              "detail": "Honour the location promise by cutting elsewhere.",
              "effects": {
                "g1": 10,
                "g2": 10,
                "g3": -18,
                "g4": -8
              },
              "outcome": "Paris survives. Two other scenes do not. The agent calls this protecting the vision.",
              "quality": 55,
              "leverage": 0,
              "id": "entertainment_promise_1"
            },
            {
              "label": "Reopen the location promise",
              "detail": "Show the cost gap and ask the star to choose a smaller Paris unit.",
              "effects": {
                "g1": -10,
                "g2": -15,
                "g3": 12,
                "g4": 5
              },
              "outcome": "The agent forwards your Monday message. You forward the budget. An exchange of literary merit follows.",
              "quality": 80,
              "leverage": 1,
              "id": "entertainment_promise_2"
            }
          ],
          "closing": "The location had a budget, despite the vision."
        }
      },
      {
        "id": "clarify",
        "label": "Price the demand before confirming",
        "detail": "We will price the Paris option and compare it with the approved plan before making a commitment.",
        "immediate": "Ari says the star has other offers. The accountant says the budget also has limits. Both sound sincere.",
        "outcome": "Location options and budget comparison",
        "seedEffects": {
          "g1": -5,
          "g2": -8,
          "g3": 10,
          "g4": 3
        },
        "leverage": 1,
        "quality": 80,
        "callback": {
          "subject": "RE: Very minor location preference",
          "body": [
            "The costed options reach the meeting together. Talent wants the expensive one. You can now show what would have to give."
          ],
          "choices": [
            {
              "label": "Present the costed alternatives",
              "detail": "Ask talent and finance to choose which sacrifice they can defend.",
              "effects": {
                "g1": -5,
                "g2": -8,
                "g3": 12,
                "g4": 8
              },
              "outcome": "Everyone now has a number to dislike. It is progress, although the meeting runs over.",
              "quality": 90,
              "leverage": 1,
              "id": "entertainment_clarify_1"
            },
            {
              "label": "Approve a capped Paris visit",
              "detail": "Spend part of the contingency on limited exteriors.",
              "effects": {
                "g1": 8,
                "g2": 8,
                "g3": -10,
                "g4": 5
              },
              "outcome": "The star gets Paris. Production gets a smaller contingency and a reason to check the weather twice.",
              "quality": 70,
              "leverage": 0,
              "id": "entertainment_clarify_2"
            }
          ],
          "closing": "Everyone saw the same numbers. Nobody liked them equally."
        }
      },
      {
        "id": "limit",
        "label": "Offer a short Paris unit and keep the main shoot",
        "detail": "We can explore a short Paris unit while keeping the main production where the budget works. Producer credit needs a separate discussion.",
        "immediate": "Ari agrees to discuss it. This is not agreement, but it is cheaper than the flight you nearly booked.",
        "outcome": "Paris unit proposal; main production unchanged",
        "seedEffects": {
          "g1": 5,
          "g2": -5,
          "g3": 5,
          "g4": -3
        },
        "leverage": 1,
        "quality": 75,
        "callback": {
          "subject": "RE: Very minor location preference",
          "body": [
            "The short unit protects most of the schedule. The agent is still negotiating the credit. You have one argument left instead of an entire new film budget."
          ],
          "choices": [
            {
              "label": "Keep the credit separate from the location",
              "detail": "Confirm the short unit and negotiate the title on its own merits.",
              "effects": {
                "g1": 5,
                "g2": -8,
                "g3": 10,
                "g4": 5
              },
              "outcome": "The location is settled. The credit remains a conversation. You have prevented one demand from breeding two.",
              "quality": 85,
              "leverage": 0,
              "id": "entertainment_limit_1"
            },
            {
              "label": "Offer the credit with defined duties",
              "detail": "Agree the title only with a written role and no change to the shooting plan.",
              "effects": {
                "g1": 10,
                "g2": 10,
                "g3": -5,
                "g4": -5
              },
              "outcome": "The poster gains another line. The producer agreement gains actual obligations. Ari reads it more slowly.",
              "quality": 75,
              "leverage": 1,
              "id": "entertainment_limit_2"
            }
          ],
          "closing": "The film remained more expensive than the poster."
        }
      }
    ]
  },
  "sales": {
    "subject": "Can I put you down for the quarter?",
    "from": "Sales VP · Monday Forecast",
    "role": "Enterprise Account Executive",
    "kicker": "MONDAY · 08:47 · ACTION REQUIRED",
    "body": [
      "The prospect said they loved the demo. Board forecast is due this morning. Can we call this deal committed? We can sort out procurement, legal and whoever owns the budget during the week."
    ],
    "choices": [
      {
        "id": "promise",
        "label": "Put it in Commit",
        "detail": "Yes, put it in Commit. I'll get the remaining steps closed this week.",
        "immediate": "Your manager breathes out. You have accepted responsibility for three departments at another company.",
        "outcome": "Deal entered as Commit on Monday",
        "seedEffects": {
          "g1": 8,
          "g2": -5,
          "g3": -10,
          "g4": 3
        },
        "leverage": 0,
        "quality": 45,
        "callback": {
          "subject": "RE: Can I put you down for the quarter?",
          "body": [
            "Procurement opens with a discount demand. Your manager opens with your Monday forecast. Both have noticed the time."
          ],
          "choices": [
            {
              "label": "Trade a smaller discount for a buyer commitment",
              "detail": "Protect the close with approved give/get terms.",
              "effects": {
                "g1": 10,
                "g2": -5,
                "g3": -5,
                "g4": -10
              },
              "outcome": "The deal may close, but your early forecast has made the clock an additional negotiator.",
              "quality": 65,
              "leverage": 0,
              "id": "sales_promise_1"
            },
            {
              "label": "Correct the forecast before negotiating",
              "detail": "Tell your manager the truth and let the buyer process determine the date.",
              "effects": {
                "g1": -12,
                "g2": 8,
                "g3": 12,
                "g4": -8
              },
              "outcome": "The forecast shrinks before it embarrasses the board. Your manager calls it disappointing accuracy.",
              "quality": 85,
              "leverage": 1,
              "id": "sales_promise_2"
            }
          ],
          "closing": "The forecast became part of the negotiation."
        }
      },
      {
        "id": "clarify",
        "label": "Keep it in Best Case until the buyer confirms",
        "detail": "Best Case for now. I need the budget owner and procurement timeline confirmed before I commit it.",
        "immediate": "The forecast shrinks. Your manager calls it conservative, as though this were a confession.",
        "outcome": "Best Case; buyer milestones outstanding",
        "seedEffects": {
          "g1": -5,
          "g2": 5,
          "g3": 10,
          "g4": 0
        },
        "leverage": 1,
        "quality": 80,
        "callback": {
          "subject": "RE: Can I put you down for the quarter?",
          "body": [
            "The buyer's process is slower than the demo enthusiasm. The deal is still alive. The board forecast has not been held hostage by it."
          ],
          "choices": [
            {
              "label": "Keep the deal in Best Case",
              "detail": "Document the buyer steps still outstanding.",
              "effects": {
                "g1": -5,
                "g2": 8,
                "g3": 12,
                "g4": 0
              },
              "outcome": "The forecast stays defensible. Your manager still wants the signature. Both facts can coexist.",
              "quality": 85,
              "leverage": 1,
              "id": "sales_clarify_1"
            },
            {
              "label": "Offer an approved commercial trade",
              "detail": "Use a modest concession for an explicit procurement deadline.",
              "effects": {
                "g1": 8,
                "g2": 5,
                "g3": -5,
                "g4": -8
              },
              "outcome": "The buyer gets a concession. You get a date with an owner. Neither is a signature yet.",
              "quality": 70,
              "leverage": 0,
              "id": "sales_clarify_2"
            }
          ],
          "closing": "The number had to earn its place."
        }
      },
      {
        "id": "limit",
        "label": "Ask for a joint close plan today",
        "detail": "I'll ask the champion to bring the budget owner and procurement into a joint plan today. We can commit once the dates are theirs too.",
        "immediate": "The champion agrees to try. Your manager wanted a number; you have supplied a meeting.",
        "outcome": "Buyer-owned close plan requested",
        "seedEffects": {
          "g1": 0,
          "g2": 8,
          "g3": -5,
          "g4": 3
        },
        "leverage": 1,
        "quality": 75,
        "callback": {
          "subject": "RE: Can I put you down for the quarter?",
          "body": [
            "The buyer has named owners and dates. One date has slipped, visibly. You can negotiate the remaining work instead of discovering it at 4:59."
          ],
          "choices": [
            {
              "label": "Reforecast using the buyer’s actual dates",
              "detail": "Update the joint plan and move the close date openly.",
              "effects": {
                "g1": -8,
                "g2": 12,
                "g3": 12,
                "g4": -3
              },
              "outcome": "The deal moves. The information improves. This is less exciting than ringing the bell and more useful than pretending.",
              "quality": 90,
              "leverage": 1,
              "id": "sales_limit_1"
            },
            {
              "label": "Escalate the blocked step together",
              "detail": "Ask the champion to bring the budget owner into a joint call.",
              "effects": {
                "g1": 8,
                "g2": 8,
                "g3": 0,
                "g4": -5
              },
              "outcome": "The right person joins the conversation. You still need a decision, but at least the room now contains someone who can make one.",
              "quality": 80,
              "leverage": 0,
              "id": "sales_limit_2"
            }
          ],
          "closing": "The buyer finally appeared in the close plan."
        }
      }
    ]
  }
};
