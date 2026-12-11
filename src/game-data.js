const MINI_GAMES = [
  {
    "id": "decoder",
    "num": 1,
    "title": "What Does This Mean?",
    "tag": "SUBTEXT DECODER",
    "desc": "Translate passive-aggressive emails before the timer runs out."
  },
  {
    "id": "salad",
    "num": 2,
    "title": "Buzzword Salad",
    "tag": "SENTENCE BUILDER",
    "desc": "Build a grammatically complete sentence that says remarkably little."
  },
  {
    "id": "whosaid",
    "num": 3,
    "title": "Who Said It?",
    "tag": "ROLE ATTRIBUTION",
    "desc": "Read the quote. Find the department responsible."
  },
  {
    "id": "jeopardy",
    "num": 4,
    "title": "Corporate Jeopardy",
    "tag": "TRIVIA BOARD",
    "desc": "3×3 industry board with a Daily Double Reply-All trap."
  },
  {
    "id": "odd",
    "num": 5,
    "title": "One Does Not Belong",
    "tag": "ODD ONE OUT",
    "desc": "Spot the fake buzzword or the healthy human boundary."
  },
  {
    "id": "gauntlet",
    "num": 6,
    "title": "The Inbox Gauntlet",
    "tag": "SWIPE + X-RAY",
    "desc": "Read the evidence, spend your leverage and live with the reply."
  }
];

const INDUSTRIES = {
  "banking": {
    "id": "banking",
    "name": "Banking",
    "shortName": "Banking",
    "icon": "🏦",
    "role": "Vice President, Advisory",
    "accent": "#3B82F6",
    "gauges": [
      {
        "key": "g1",
        "label": "BONUS",
        "icon": "💰",
        "color": "#10B981"
      },
      {
        "key": "g2",
        "label": "BACKING",
        "icon": "🎩",
        "color": "#F59E0B"
      },
      {
        "key": "g3",
        "label": "SLEEP",
        "icon": "😴",
        "color": "#06B6D4"
      },
      {
        "key": "g4",
        "label": "COMPLIANCE",
        "icon": "⚖️",
        "color": "#EF4444"
      }
    ],
    "decoder": [
      {
        "sender": "MD_chad@bulgebracket.com • 11:48 PM",
        "quote": "\"Pls fix. Let’s take a fresh look at the LBO sensitivity table before tomorrow’s 7 AM page turn.\"",
        "options": [
          "I broke a circular reference at midnight and you are sleeping under your desk.",
          "We should politely ask the client to extend the pitch deadline by two weeks.",
          "The model looks great, just change the font from Arial to Calibri.",
          "Take the morning off and we will circle back on Thursday afternoon."
        ],
        "answer": 0,
        "note": "In M&A, \"Pls fix\" after 11 PM means your Seamless dinner order is your only friend."
      },
      {
        "sender": "Associate_Kyle • Slack #deal-team-alpha",
        "quote": "\"Let’s socialize these EBITDA add-backs with the sponsor before we lock the CIM.\"",
        "options": [
          "See if the private equity buyer lets us pretend one-time losses never happened.",
          "Host a casual happy hour mixer for our junior analysts.",
          "Publish the confidential merger numbers on our public LinkedIn page.",
          "Ask the compliance officer to audit our expense receipts."
        ],
        "answer": 0,
        "note": "\"Adjusted Community-Driven EBITDA\" is an art form."
      },
      {
        "sender": "VP_Operations • Urgent Memo",
        "quote": "\"We need to ensure tight information barriers while maximizing cross-divisional wallet share.\"",
        "options": [
          "Legally we cannot share insider info, yet somehow I still expect you to cross-sell them.",
          "Renovate the 42nd-floor conference rooms with imported stone dividers.",
          "Switch all client wire transfers to physical paper checks.",
          "Freeze hiring across the entire fixed-income desk."
        ],
        "answer": 0,
        "note": "Compliance loves walls; Managing Directors love doors."
      },
      {
        "sender": "Client_CFO • Re: Fee Structure",
        "quote": "\"We view this fairness opinion as a relationship-building exercise for future mandates.\"",
        "options": [
          "We want you to do 300 hours of valuation work for basically zero advisory fee.",
          "We are doubling your retainer out of pure gratitude.",
          "Please send three more analysts to our headquarters immediately.",
          "Our board has already signed the merger agreement without reading it."
        ],
        "answer": 0,
        "note": "\"Relationship exercise\" translates directly to $0.00 in Q4 fees."
      }
    ],
    "salad": [
      {
        "prompt": "Pitch a distressed merger to an impatient Managing Director:",
        "starters": [
          "We must",
          "Our desk will",
          "Let’s"
        ],
        "verbs": [
          "monetize",
          "de-risk",
          "syndicate"
        ],
        "objects": [
          "accretive dry powder",
          "trough-cycle liquidity",
          "sponsor-backed synergies"
        ],
        "closers": [
          "before market open.",
          "via a bespoke waterfall.",
          "on a no-names basis."
        ],
        "translation": "SYN-C: \"We are going to package a risky debt deal and hope institutional buyers don’t read footnote 14.\""
      },
      {
        "prompt": "Explain why the pitchbook took 19 hours to format:",
        "starters": [
          "The team",
          "Junior coverage",
          "We"
        ],
        "verbs": [
          "granulated",
          "re-baselined",
          "calibrated"
        ],
        "objects": [
          "pro-forma multiples",
          "football-field valuations",
          "capital stack tranches"
        ],
        "closers": [
          "for the 6 AM page turn.",
          "with zero margin compression.",
          "per MD redlines."
        ],
        "translation": "SYN-C: \"We nudged seventeen bar charts two pixels to the left at 3:30 AM.\""
      },
      {
        "prompt": "Deflect a compliance question about an off-channel text:",
        "starters": [
          "Our desk",
          "Coverage leads",
          "We proactively"
        ],
        "verbs": [
          "ring-fenced",
          "architected",
          "institutionalized"
        ],
        "objects": [
          "fiduciary guardrails",
          "information-barrier protocols",
          "audit-ready workflows"
        ],
        "closers": [
          "across all deal rooms.",
          "in strict adherence to FINRA.",
          "with full transparency."
        ],
        "translation": "SYN-C: \"Please do not check our WhatsApp group chat.\""
      }
    ],
    "whosaid": [
      {
        "quote": "\"If you’re not billing 95 hours a week during earnings season, are you even passionate about shareholder value?\"",
        "roles": [
          "Managing Director",
          "First-Day Summer Intern",
          "SEC Compliance Examiner",
          "Office Barista"
        ],
        "answer": 0,
        "bio": "MD Brad owns four Patagonia vests and hasn’t seen his golden retriever since 2022."
      },
      {
        "quote": "\"I accidentally pasted the rival bidder’s logo onto slide 4 of our pitch deck and it’s already printed.\"",
        "roles": [
          "Sleep-Deprived 1st-Year Analyst",
          "Head of Global Risk",
          "Private Equity Founder",
          "An Unchecked AI Draft"
        ],
        "answer": 0,
        "bio": "42 hours without REM sleep turns logo verification into extreme sports."
      },
      {
        "quote": "\"We’re not laying off 12% of the trading floor—we’re executing a strategic capital reallocation.\"",
        "roles": [
          "Wall Street CEO on CNBC",
          "Compliance Whistleblower",
          "HR Wellness Coordinator",
          "Retail Day Trader"
        ],
        "answer": 0,
        "bio": "Stock price jumped 3.4% the moment he said \"reallocation.\""
      },
      {
        "quote": "“Deleting the disappearing-message app does not make the recordkeeping problem disappear.”",
        "roles": [
          "Compliance Officer",
          "M&A Managing Director",
          "Syndicate Desk Intern",
          "Hedge Fund Manager"
        ],
        "answer": 0,
        "bio": "The only person on the floor who actually reads the employee handbook."
      }
    ],
    "jeopardy": [
      {
        "name": "DEAL DISASTERS",
        "clues": [
          {
            "val": 200,
            "clue": "The dreaded two-word email sent by an MD at 1:15 AM with zero further explanation.",
            "choices": [
              "What is \"Pls fix\"?",
              "What is \"Great job\"?",
              "What is \"Log off\"?",
              "What is \"Bonus up\"?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "When a sleepy analyst hits this button and leaks a confidential merger model to 800 clients.",
            "choices": [
              "What is Reply-All?",
              "What is Auto-Save?",
              "What is Dark Mode?",
              "What is Spellcheck?"
            ],
            "answer": 0,
            "dailyDouble": true
          },
          {
            "val": 600,
            "clue": "A valuation chart shaped like a gridiron used to justify whatever price the client already picked.",
            "choices": [
              "What is a Football Field?",
              "What is a Scatter Plot?",
              "What is a Pie Chart?",
              "What is a Gantt Bar?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "VEST & STATUS",
        "clues": [
          {
            "val": 200,
            "clue": "The sleeveless fleece garment that serves as unofficial Midtown banking armor.",
            "choices": [
              "What is a Patagonia vest?",
              "What is a tuxedo?",
              "What is a hoodie?",
              "What is a trench coat?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "The $35 corporate meal stipend that kicks in only after you sacrifice your evening plans.",
            "choices": [
              "What is Seamless dinner?",
              "What is free breakfast?",
              "What is a yacht bonus?",
              "What is petty cash?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "An earnings measure before interest, taxes, depreciation and amortisation, then adjusted until management likes it.",
            "choices": [
              "What is Adjusted EBITDA?",
              "What is Net Cash?",
              "What is Gross Margin?",
              "What is Book Value?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "REGULATORY PAIN",
        "clues": [
          {
            "val": 200,
            "clue": "The invisible barrier separating M&A advisors from public equity traders.",
            "choices": [
              "What is a Information Barrier?",
              "What is a Cubicle?",
              "What is a Firewall?",
              "What is a Glass Door?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "Mandatory two-week vacation required so auditors can verify you aren’t cooking the books.",
            "choices": [
              "What is Block Leave?",
              "What is Sabbatical?",
              "What is Quiet Quitting?",
              "What is Garden Leave?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "Paid exile where you sit at home for 90 days before joining a rival bank.",
            "choices": [
              "What is Garden Leave?",
              "What is Jury Duty?",
              "What is Day Trading?",
              "What is Severance?"
            ],
            "answer": 0
          }
        ]
      }
    ],
    "odd": [
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real Wall Street terms. Spot the fabricated impostor:",
        "items": [
          {
            "text": "Poison Pill Defense",
            "isOdd": false,
            "reason": "Real: Anti-takeover tactic diluting hostile acquirers."
          },
          {
            "text": "Dead Cat Bounce",
            "isOdd": false,
            "reason": "Real: Temporary recovery in a falling stock price."
          },
          {
            "text": "Tombstone Ad",
            "isOdd": false,
            "reason": "Real: Formal print notice announcing a closed deal."
          },
          {
            "text": "Velvet Mezzanine Flip",
            "isOdd": true,
            "reason": "FAKE: Totally made up by SYN-C."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are toxic banking norms. Spot the healthy human boundary:",
        "items": [
          {
            "text": "Checking Slack during your own wedding",
            "isOdd": false,
            "reason": "Toxic norm: \"Dedication to deal flow.\""
          },
          {
            "text": "Printing a 140-page deck at 4 AM for a 2-pixel margin fix",
            "isOdd": false,
            "reason": "Toxic norm: Page-turn perfectionism."
          },
          {
            "text": "Turning off work notifications on Sunday afternoon",
            "isOdd": true,
            "reason": "HEALTHY BOUNDARY: Basic human recovery!"
          },
          {
            "text": "Bragging about only sleeping 3 hours since Tuesday",
            "isOdd": false,
            "reason": "Toxic norm: Analyst trauma olympics."
          }
        ]
      },
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real M&A / finance terms. Spot the fake:",
        "items": [
          {
            "text": "White Knight",
            "isOdd": false,
            "reason": "Real: Friendly acquirer rescuing a target company."
          },
          {
            "text": "Haircut",
            "isOdd": false,
            "reason": "Real: Percentage reduction applied to asset value."
          },
          {
            "text": "Dry Powder",
            "isOdd": false,
            "reason": "Real: Uninvested cash reserves ready to deploy."
          },
          {
            "text": "Quantum Escrow Bubble",
            "isOdd": true,
            "reason": "FAKE: Sounds expensive, means nothing."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are classic analyst traps. Spot the sane behavior:",
        "items": [
          {
            "text": "Eating cold Pad Thai over an Excel model at 1 AM",
            "isOdd": false,
            "reason": "Classic trap: Seamless Stockholm syndrome."
          },
          {
            "text": "Asking if a non-urgent slide can wait until Monday morning",
            "isOdd": true,
            "reason": "HEALTHY BOUNDARY: Protecting weekend sanity!"
          },
          {
            "text": "Apologizing when the MD changes his own mind",
            "isOdd": false,
            "reason": "Classic trap: Reflexive analyst guilt."
          },
          {
            "text": "Keeping a spare dress shirt in your bottom desk drawer",
            "isOdd": false,
            "reason": "Classic trap: Preparing to live at the office."
          }
        ]
      }
    ],
    "gauntlet": [
      {
        "title": "11:58 PM Pitchbook Redlines",
        "speaker": "MD CHAD",
        "bg": "#DBEAFE",
        "speech": "Need the 80-page IPO pitch re-sorted by market cap before my 6:30 AM flight. Pls fix!",
        "hotspotA": {
          "x": 66,
          "y": 34,
          "label": "FLIGHT: 6:30 AM",
          "scanText": "TRANSLATION: Chad isn’t even reading pages 12–80—he only presents the Executive Summary."
        },
        "hotspotB": {
          "x": 26,
          "y": 64,
          "label": "MACRO SCRIPT",
          "scanText": "EVIDENCE: A tested sorting script exists. Its output still needs reconciliation and a check of changed tables."
        },
        "left": {
          "label": "Pull an all-nighter",
          "preview": "Manually copy-paste 80 slides until sunrise.",
          "effects": {
            "g1": 10,
            "g2": 15,
            "g3": -25,
            "g4": 5
          },
          "outcome": "Finished at 5:45 AM. Your eyes vibrate like tuning forks.",
          "bot": "The flight is on time. You are no longer a time zone."
        },
        "right": {
          "label": "Send the checked summary now",
          "preview": "Send the decision pages before the flight and schedule the full appendix for noon.",
          "effects": {
            "g1": -5,
            "g2": -8,
            "g3": 10,
            "g4": 8
          },
          "outcome": "The client gets the usable pages. Chad gets an appendix deadline he did not personally invent.",
          "bot": "The deck has fewer pages. Chad has more feelings."
        },
        "power": {
          "label": "Automate the sort; check the output",
          "preview": "Use the existing script, then reconcile the totals and inspect the changed tables.",
          "effects": {
            "g1": 8,
            "g2": 10,
            "g3": 8,
            "g4": 10
          },
          "outcome": "The script does the repetition. You do the checks. Delivery arrives without an additional dawn.",
          "bot": "The macro has no ambition to become Managing Director."
        }
      },
      {
        "title": "The \"Casual\" WhatsApp Tip",
        "speaker": "ASSOCIATE KYLE",
        "bg": "#FEF3C7",
        "speech": "Yo, the acquirer’s VP just texted me their max bid on WhatsApp! Should I forward it to the trading desk?",
        "hotspotA": {
          "x": 52,
          "y": 34,
          "label": "WHATSAPP ICON",
          "scanText": "CONTEXT: This appears to be confidential deal information. Forwarding it or trading on it creates a serious compliance risk."
        },
        "hotspotB": {
          "x": 75,
          "y": 62,
          "label": "SEC HOTLINE",
          "scanText": "EVIDENCE: The approved escalation channel preserves the message and records who has seen it."
        },
        "left": {
          "label": "Forward to trading desk",
          "preview": "\"Huge alpha! Let the prop desk know right now!\"",
          "effects": {
            "g1": 20,
            "g2": 10,
            "g3": 0,
            "g4": -35
          },
          "outcome": "Compliance freezes your badge within 18 minutes.",
          "bot": "The message now has more recipients and fewer excuses."
        },
        "right": {
          "label": "Preserve it and stop the conversation",
          "preview": "Do not forward or trade on the message. Preserve it while seeking the approved reporting route.",
          "effects": {
            "g1": 0,
            "g2": -5,
            "g3": -5,
            "g4": 12
          },
          "outcome": "The conversation stops. The message stays intact. You spend the next half-hour locating the responsible officer.",
          "bot": "Inconvenient records are still records."
        },
        "power": {
          "label": "Preserve and notify Compliance",
          "preview": "Use the approved reporting route and record who received the information.",
          "effects": {
            "g1": 0,
            "g2": -3,
            "g3": -3,
            "g4": 20
          },
          "outcome": "Compliance takes over the review. Kyle asks whether this really needed a case number.",
          "bot": "It did need a case number."
        }
      },
      {
        "title": "Bonus Pool Whisper Number",
        "speaker": "PARTNER VICTORIA",
        "bg": "#F3E8FF",
        "isReview": true,
        "speech": "Year-end comp committee meets in 10 minutes. Why should we give you top-bucket bonus?",
        "hotspotA": {
          "x": 48,
          "y": 34,
          "label": "FEE LEDGER",
          "scanText": "TRANSLATION: Partners reward closed advisory fees—not hours spent formatting fonts."
        },
        "hotspotB": {
          "x": 25,
          "y": 64,
          "label": "RETENTION OFFER",
          "scanText": "INTEL: A rival boutique bank tried to poach you last Tuesday."
        },
        "left": {
          "label": "Cite your 90-hour weeks",
          "preview": "\"I billed 3,800 hours this year and never missed a page turn!\"",
          "effects": {
            "g1": 5,
            "g2": 10,
            "g3": -10,
            "g4": 5
          },
          "outcome": "Respectable middle-bucket payout, though Partners shrug at hours.",
          "bot": "The hours are documented. The commercial value remains a discussion."
        },
        "right": {
          "label": "Put the rival offer on the table",
          "preview": "Discuss the outside offer as a real retention question.",
          "effects": {
            "g1": 15,
            "g2": -12,
            "g3": 5,
            "g4": 0
          },
          "outcome": "The committee takes the offer seriously. Chad takes it personally.",
          "bot": "Market value has become a relationship issue."
        },
        "power": {
          "label": "Present attributable fees and team results",
          "preview": "Show the work you can substantiate, the revenue it supported and who helped deliver it.",
          "effects": {
            "g1": 18,
            "g2": 8,
            "g3": 3,
            "g4": 5
          },
          "outcome": "The committee has evidence for the discussion. It still has a budget.",
          "bot": "Your contribution has survived the adjective removal."
        }
      }
    ]
  },
  "bigtech": {
    "id": "bigtech",
    "name": "Big Tech",
    "shortName": "Big Tech",
    "icon": "💻",
    "role": "Staff Growth Alignment Lead",
    "accent": "#06B6D4",
    "gauges": [
      {
        "key": "g1",
        "label": "STOCK",
        "icon": "📈",
        "color": "#10B981"
      },
      {
        "key": "g2",
        "label": "VELOCITY",
        "icon": "🚀",
        "color": "#06B6D4"
      },
      {
        "key": "g3",
        "label": "SANITY",
        "icon": "🧠",
        "color": "#F59E0B"
      },
      {
        "key": "g4",
        "label": "TRUST",
        "icon": "⭐",
        "color": "#8B5CF6"
      }
    ],
    "decoder": [
      {
        "sender": "Staff_PM_Devon • #product-alignment",
        "quote": "“Let’s double-click on that offline. The VP is here for a green status update, not an outage discussion.”",
        "options": [
          "Stop talking about the huge bug you just found because the VP is on this call.",
          "Move the technical discussion to a smaller group after the status update.",
          "Cancel all engineering sprints for the rest of the quarter.",
          "Deploy the broken code straight to 100% of production users."
        ],
        "answer": 0,
        "note": "\"Take it offline\" is the universal Big Tech mute button for inconvenient truths."
      },
      {
        "sender": "Eng_Director • Promo Calibration Doc",
        "quote": "\"To hit L6 Staff, you need to demonstrate 10x cross-org force multiplication beyond shipping code.\"",
        "options": [
          "Write massive RFC design docs that nobody reads and host 14 alignment meetings.",
          "Fix ten critical security vulnerabilities silently over the weekend.",
          "Take two weeks of uninterrupted PTO without checking Slack.",
          "Delete legacy microservices to save $40k/month in cloud bills."
        ],
        "answer": 0,
        "note": "Actually fixing bugs gets you \"Meets Expectations.\" Writing a 30-page RFC gets you promoted."
      },
      {
        "sender": "CEO_AllHands • Q3 Keynote",
        "quote": "\"We are entering a Year of Efficiency to unlock hyper-scale AI agentic workflows.\"",
        "options": [
          "We are cutting free kombucha and laying off 8% of middle management while adding a chatbot.",
          "Every engineer is getting a 40% base salary raise and free ergonomic chairs.",
          "We are shutting down our cloud infrastructure and returning to paper.",
          "All meetings are permanently banned across every time zone."
        ],
        "answer": 0,
        "note": "\"Year of Efficiency\" + \"AI\" = Wall Street cheers while snacks disappear."
      },
      {
        "sender": "Design_Systems_Lead • Figma Comment",
        "quote": "\"Can we sunset this legacy modal and migrate to our atomic north-star design tokens?\"",
        "options": [
          "Spend six weeks changing a blue button to a slightly different shade of blue.",
          "Shut down the company’s main website permanently.",
          "Remove dark mode from the mobile app.",
          "Let engineers pick whatever random fonts they want."
        ],
        "answer": 0,
        "note": "A 6-week sprint for 2 hex values of blue."
      }
    ],
    "salad": [
      {
        "prompt": "Write an L6 Staff Engineer promotion packet summary:",
        "starters": [
          "I",
          "Our pod",
          "Cross-org teams"
        ],
        "verbs": [
          "architected",
          "evangelized",
          "unblocked"
        ],
        "objects": [
          "zero-latency AI flywheels",
          "north-star OKR alignment",
          "10x platform primitives"
        ],
        "closers": [
          "at planetary scale.",
          "with zero P0 regressions.",
          "across 12 partner orgs."
        ],
        "translation": "SYN-C: \"I added a caching layer and posted about it in six Slack channels.\""
      },
      {
        "prompt": "Explain why a simple login form is 3 weeks behind schedule:",
        "starters": [
          "We",
          "Product & Eng",
          "Our sprint"
        ],
        "verbs": [
          "pivoted toward",
          "dogfooded",
          "re-indexed"
        ],
        "objects": [
          "asynchronous micro-frontends",
          "composable auth paradigms",
          "privacy-first telemetry"
        ],
        "closers": [
          "for Q4 readiness.",
          "pending security sign-off.",
          "after stakeholder feedback."
        ],
        "translation": "SYN-C: \"Two teams argued for 15 days over which auth library to import.\""
      },
      {
        "prompt": "Pitch a chatbot wrapper to the Executive Review:",
        "starters": [
          "This initiative",
          "Our agentic layer",
          "The platform"
        ],
        "verbs": [
          "supercharges",
          "democratizes",
          "infuses"
        ],
        "objects": [
          "generative user journeys",
          "ambient intelligence",
          "frictionless prompt loops"
        ],
        "closers": [
          "with +40% DAU lift.",
          "on day one.",
          "using existing embeddings."
        ],
        "translation": "SYN-C: \"It is an API call to an LLM with a sparkle icon next to it.\""
      }
    ],
    "whosaid": [
      {
        "quote": "\"I spent 4 hours writing a 2,000-word RFC on whether our microservice should be called UserFetcher or FetchUserService.\"",
        "roles": [
          "L6 Staff Backend Engineer",
          "Enterprise Account Exec",
          "HR Recruiter",
          "Series A VC"
        ],
        "answer": 0,
        "bio": "Bikeshedding naming conventions is his love language."
      },
      {
        "quote": "\"We don’t have users anymore—we have Monthly Active Ecosystem Participants!\"",
        "roles": [
          "Growth Product Manager",
          "Site Reliability Engineer",
          "Security Auditor",
          "Data Center Tech"
        ],
        "answer": 0,
        "bio": "Changed the metric definition right before quarterly earnings."
      },
      {
        "quote": "\"I pushed a hotfix straight to prod on Friday at 4:58 PM without tests because I felt confident.\"",
        "roles": [
          "Overconfident New Developer",
          "Principal Security Architect",
          "VP of Legal",
          "Scrum Master"
        ],
        "answer": 0,
        "bio": "Triggered 47 PagerDuty alerts before his Uber even arrived."
      },
      {
        "quote": "\"Let’s circle back to foster synergistic north-star velocity across our holistic cloud canvas.\"",
        "roles": [
          "Actually Generated by an LLM",
          "Linus Torvalds",
          "On-Call SRE at 3 AM",
          "Database Admin"
        ],
        "answer": 0,
        "bio": "Even SYN-C’s bullshit filter choked on this synthetic corporate soup."
      }
    ],
    "jeopardy": [
      {
        "name": "AGILE THEATER",
        "clues": [
          {
            "val": 200,
            "clue": "The daily 15-minute status ritual that somehow always lasts 45 minutes.",
            "choices": [
              "What is Standup?",
              "What is Retro?",
              "What is Hackathon?",
              "What is Code Freeze?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "Arguing passionately for two hours over the color of a minor button while ignoring a broken database.",
            "choices": [
              "What is Bikeshedding?",
              "What is Dogfooding?",
              "What is Sharding?",
              "What is Pair Coding?"
            ],
            "answer": 0,
            "dailyDouble": true
          },
          {
            "val": 600,
            "clue": "Forcing employees to use their own buggy internal beta app before customers see it.",
            "choices": [
              "What is Dogfooding?",
              "What is Sandboxing?",
              "What is Canarying?",
              "What is Fuzzing?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "PROMO LADDER",
        "clues": [
          {
            "val": 200,
            "clue": "Company stock grants that vest over four years—also known as \"golden handcuffs.\"",
            "choices": [
              "What are RSUs?",
              "What are NFTs?",
              "What are Options?",
              "What are Bonds?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "The acronym for a formal technical proposal document created solely to get promoted.",
            "choices": [
              "What is an RFC?",
              "What is a CSV?",
              "What is an SLA?",
              "What is a DNS?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "The dreaded HR performance list that gives you 30 days to ship miracles or pack up.",
            "choices": [
              "What is a PIP?",
              "What is an OKR?",
              "What is an MVP?",
              "What is an NDA?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "PROD OUTAGES",
        "clues": [
          {
            "val": 200,
            "clue": "The blameless document written after you accidentally take down the entire website.",
            "choices": [
              "What is a Post-Mortem?",
              "What is a Changelog?",
              "What is a README?",
              "What is a Roadmap?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "Doing 12 unrelated tiny chores just so you can fix one config file.",
            "choices": [
              "What is Yak Shaving?",
              "What is Rubber Ducking?",
              "What is Refactoring?",
              "What is Forking?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "Explaining your broken code line-by-line to an inanimate yellow bath toy.",
            "choices": [
              "What is Rubber Ducking?",
              "What is Pair Programming?",
              "What is Fuzz Testing?",
              "What is Load Balancing?"
            ],
            "answer": 0
          }
        ]
      }
    ],
    "odd": [
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real Silicon Valley engineering slang. Spot the fake:",
        "items": [
          {
            "text": "Yak Shaving",
            "isOdd": false,
            "reason": "Real: Endless chain of tiny prerequisite tasks."
          },
          {
            "text": "Bus Factor",
            "isOdd": false,
            "reason": "Real: How many devs can disappear before a project dies."
          },
          {
            "text": "Heisenbug",
            "isOdd": false,
            "reason": "Real: A bug that vanishes when you try to inspect it."
          },
          {
            "text": "Hyper-Threading the Scrum",
            "isOdd": true,
            "reason": "FAKE: Pure CPU + Agile word salad."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are Big Tech burnout traps. Spot the healthy boundary:",
        "items": [
          {
            "text": "Answering Slack DMs from the sauna at 10 PM",
            "isOdd": false,
            "reason": "Burnout trap: Always-on availability."
          },
          {
            "text": "Snoozing PagerDuty alerts when you are NOT the on-call engineer",
            "isOdd": true,
            "reason": "HEALTHY BOUNDARY: Let the rotation work!"
          },
          {
            "text": "Writing a 15-page doc for a 3-line CSS change",
            "isOdd": false,
            "reason": "Burnout trap: Promo-driven over-engineering."
          },
          {
            "text": "Attending 7 overlapping Zoom meetings simultaneously",
            "isOdd": false,
            "reason": "Burnout trap: Calendar Tetris madness."
          }
        ]
      },
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real Product / Tech terms. Spot the impostor:",
        "items": [
          {
            "text": "Bikeshedding",
            "isOdd": false,
            "reason": "Real: Obsessing over trivial details."
          },
          {
            "text": "Technical Debt",
            "isOdd": false,
            "reason": "Real: Shortcuts taken today that slow down future code."
          },
          {
            "text": "Feature Creep",
            "isOdd": false,
            "reason": "Real: Endless unrequested additions to scope."
          },
          {
            "text": "Quantum API Marinating",
            "isOdd": true,
            "reason": "FAKE: Endpoints do not need seasoning."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are classic PM/Eng dysfunctions. Spot the sane habit:",
        "items": [
          {
            "text": "Blocking 3 hours of \"No-Meeting Focus Time\" to actually write code",
            "isOdd": true,
            "reason": "HEALTHY BOUNDARY: Deep work protected!"
          },
          {
            "text": "Launching an unannounced redesign on a holiday weekend",
            "isOdd": false,
            "reason": "Dysfunction: Guaranteed on-call nightmare."
          },
          {
            "text": "Measuring engineer productivity by raw lines of code written",
            "isOdd": false,
            "reason": "Dysfunction: Goodhart’s Law in action."
          },
          {
            "text": "Replacing clear specs with \"Just make it pop with AI\"",
            "isOdd": false,
            "reason": "Dysfunction: Magical thinking."
          }
        ]
      }
    ],
    "gauntlet": [
      {
        "title": "The \"Quick AI Pivot\" Mandate",
        "speaker": "VP DEVON",
        "bg": "#CFFAFE",
        "speech": "Earnings call is Friday! Wrap our legacy search bar in an \"Agentic AI Co-Pilot\" by tomorrow!",
        "hotspotA": {
          "x": 64,
          "y": 34,
          "label": "API RATE LIMIT",
          "scanText": "TRANSLATION: Raw LLM calls will cost $12k/day unless cached—and Devon doesn’t care about architecture."
        },
        "hotspotB": {
          "x": 26,
          "y": 64,
          "label": "SPARKLE ICON",
          "scanText": "EVIDENCE: A limited pilot with metering and a rollback can test demand without pretending cost and reliability are solved."
        },
        "left": {
          "label": "Ship the thin prototype now",
          "preview": "Put the demo online quickly and handle the support burden as it appears.",
          "effects": {
            "g1": 10,
            "g2": -8,
            "g3": -12,
            "g4": -10
          },
          "outcome": "The announcement lands. The missing limits immediately acquire users.",
          "bot": "The launch is public. The debt is internal."
        },
        "right": {
          "label": "Delay public access; show an internal demo",
          "preview": "Keep the Friday presentation and give release checks a separate deadline.",
          "effects": {
            "g1": -8,
            "g2": 8,
            "g3": 8,
            "g4": 10
          },
          "outcome": "Devon gets a demonstration and a delay. You get time to learn what it costs to run.",
          "bot": "The word launch is undergoing legal review."
        },
        "power": {
          "label": "Launch a metered, limited pilot",
          "preview": "Use caching, usage caps and a small test group with a rollback plan.",
          "effects": {
            "g1": 12,
            "g2": 8,
            "g3": -5,
            "g4": 12
          },
          "outcome": "The pilot works within its limits. Support still needs a named owner for the weekend.",
          "bot": "There is a limit. Product would prefer you not emphasise it."
        }
      },
      {
        "title": "Blameless Post-Mortem Trap",
        "speaker": "DIRECTOR SARAH",
        "bg": "#FCE7F3",
        "speech": "Remember, our post-mortems are 100% blameless! Now, who merged the bad config without a flag?",
        "hotspotA": {
          "x": 50,
          "y": 34,
          "label": "GIT BLAME LOG",
          "scanText": "TRANSLATION: A junior dev merged it, but the real failure was missing automated CI canary checks."
        },
        "hotspotB": {
          "x": 74,
          "y": 62,
          "label": "CI PIPELINE",
          "scanText": "EVIDENCE: The release process has no tested canary rollback. Adding and testing one reduces the risk; it does not abolish mistakes."
        },
        "left": {
          "label": "Name the junior dev",
          "preview": "\"Alex merged PR #402 at 3:14 PM without checking staging.\"",
          "effects": {
            "g1": 0,
            "g2": -20,
            "g3": -15,
            "g4": -15
          },
          "outcome": "So much for \"blameless\"—team trust evaporates overnight.",
          "bot": "Blameless, except for the named individual."
        },
        "right": {
          "label": "Own the review without blaming one person",
          "preview": "Accept responsibility for finding the control gap and give the review a deadline.",
          "effects": {
            "g1": -3,
            "g2": 5,
            "g3": -10,
            "g4": 8
          },
          "outcome": "The junior stays in the room. You inherit the work of making the review mean something.",
          "bot": "Responsibility has been allocated. Capacity is still pending."
        },
        "power": {
          "label": "Fund and test the missing release controls",
          "preview": "Show the review gap; assign owners to canary checks and rollback tests.",
          "effects": {
            "g1": 5,
            "g2": -8,
            "g3": 10,
            "g4": 15
          },
          "outcome": "Feature work slows while the safeguards are tested. The next mistake has fewer places to hide.",
          "bot": "A slightly slower release. A much shorter incident call."
        }
      },
      {
        "title": "L6 Staff Calibration Review",
        "speaker": "CALIBRATION COMMITTEE",
        "bg": "#F3E8FF",
        "isReview": true,
        "speech": "Final promo review! How do you prove you operated at Staff Engineer scope this half?",
        "hotspotA": {
          "x": 52,
          "y": 34,
          "label": "IMPACT MATRIX",
          "scanText": "TRANSLATION: Committee wants org-wide leverage, not individual heroics."
        },
        "hotspotB": {
          "x": 24,
          "y": 62,
          "label": "SYN-C METRICS",
          "scanText": "INTEL: Your unblocked velocity metrics across 4 sibling teams are spotless."
        },
        "left": {
          "label": "List 200 closed Jira tickets",
          "preview": "\"I personally wrote more PRs than anyone else in the org!\"",
          "effects": {
            "g1": 5,
            "g2": 10,
            "g3": -10,
            "g4": -5
          },
          "outcome": "Committee says \"Great Senior Eng execution, try again next cycle.\"",
          "bot": "Two hundred tickets. One unanswered question about impact."
        },
        "right": {
          "label": "Propose a scoped infrastructure investment",
          "preview": "Ask for one quarter to replace the bottleneck, with milestones and a stop condition.",
          "effects": {
            "g1": 5,
            "g2": -10,
            "g3": -5,
            "g4": 8
          },
          "outcome": "The committee sees a plausible plan. It asks which current commitments will move.",
          "bot": "A roadmap is now a negotiation with the calendar."
        },
        "power": {
          "label": "Show measured impact across teams",
          "preview": "Use verified adoption and build-time improvements, and credit the teams that delivered them.",
          "effects": {
            "g1": 15,
            "g2": 12,
            "g3": 5,
            "g4": 12
          },
          "outcome": "The committee can see the scope of your impact. The promotion discussion has evidence in it.",
          "bot": "Several teams improved. Only one packet gets reviewed today."
        }
      }
    ]
  },
  "consulting": {
    "id": "consulting",
    "name": "Consulting",
    "shortName": "Consulting",
    "icon": "📊",
    "role": "Engagement Manager, Transformation",
    "accent": "#8B5CF6",
    "gauges": [
      {
        "key": "g1",
        "label": "FEES",
        "icon": "⏱️",
        "color": "#10B981"
      },
      {
        "key": "g2",
        "label": "BACKING",
        "icon": "🥂",
        "color": "#F59E0B"
      },
      {
        "key": "g3",
        "label": "CLIENT TRUST",
        "icon": "🤝",
        "color": "#06B6D4"
      },
      {
        "key": "g4",
        "label": "CAPACITY",
        "icon": "📑",
        "color": "#8B5CF6"
      }
    ],
    "decoder": [
      {
        "sender": "Senior_Partner_Arthur • Airport Lounge",
        "quote": "\"Let’s boil the ocean first, then synthesize into a MECE 2x2 matrix before our SteerCo read-out.\"",
        "options": [
          "Analyze every piece of data in the building, then cram it into four boxes on one slide.",
          "Book a beach retreat for the client’s executive leadership team.",
          "Tell the client their business model is fine and refund their retainer.",
          "Delete the appendix and present a blank whiteboard."
        ],
        "answer": 0,
        "note": "Mutually Exclusive, Collectively Exhaustive—and utterly exhausting."
      },
      {
        "sender": "Engagement_Manager • Slide 64 Comment",
        "quote": "\"So what? This slide is descriptive, not prescriptive. Where is the burning platform?\"",
        "options": [
          "Rewrite the headline to scare the client into buying Phase 2 of our contract.",
          "Set a trash can on fire during the executive board presentation.",
          "Add more clip-art icons to make the numbers look friendlier.",
          "Shorten the deck from 90 slides down to 3 plain sentences."
        ],
        "answer": 0,
        "note": "No \"burning platform\" = no $2M Phase 2 extension."
      },
      {
        "sender": "Client_VP • Re: Discovery Interviews",
        "quote": "\"We’ve already had three firms study this exact problem over the last four years.\"",
        "options": [
          "We are going to ignore what you tell us and blame middle management anyway.",
          "Thank you for sharing those prior reports so we don’t repeat work.",
          "We are wrapping up the engagement three weeks early to save you money.",
          "Your internal team already knows the exact right answer."
        ],
        "answer": 0,
        "note": "Borrow the client’s watch, tell them what time it is, and bill $450/hour."
      },
      {
        "sender": "Staffing_Coordinator • Sunday 6 PM",
        "quote": "\"Great news! You’re rolling off retail strategy and flying to Omaha tomorrow for a 6-month supply-chain turnaround.\"",
        "options": [
          "Cancel your dental appointment—you now live at a Marriott Courtyard in Nebraska.",
          "Enjoy a relaxing work-from-home month with zero travel.",
          "You just got promoted to Senior Partner with full equity.",
          "Your billable utilization target has been reduced to 50%."
        ],
        "answer": 0,
        "note": "Platinum airline status is paid for in Sunday evening flights."
      }
    ],
    "salad": [
      {
        "prompt": "Write an executive headline for a 110-slide transformation deck:",
        "starters": [
          "Clients must",
          "Our diagnostic",
          "Leadership should"
        ],
        "verbs": [
          "operationalize",
          "de-average",
          "synergize"
        ],
        "objects": [
          "MECE value-creation levers",
          "zero-based cost transformation",
          "end-to-end operating models"
        ],
        "closers": [
          "to capture $40M run-rate.",
          "via a 100-day sprint.",
          "across core verticals."
        ],
        "translation": "SYN-C: \"Fire 10% of middle management and buy new accounting software.\""
      },
      {
        "prompt": "Justify a $1.5M Phase 2 extension to the Steering Committee:",
        "starters": [
          "Phase 2",
          "Our PMO",
          "This roadmap"
        ],
        "verbs": [
          "de-risks",
          "cascades",
          "unlocks"
        ],
        "objects": [
          "cross-functional change-management",
          "granulated KPI governance",
          "quick-win EBITDA capture"
        ],
        "closers": [
          "before Q4 close.",
          "with weekly SteerCo pulse checks.",
          "at minimal disruption."
        ],
        "translation": "SYN-C: \"Give us another six months to supervise you doing the work we recommended.\""
      },
      {
        "prompt": "Explain a missing data table to an angry Partner:",
        "starters": [
          "The analyst pod",
          "We",
          "Our workstream"
        ],
        "verbs": [
          "triangulated",
          "stress-tested",
          "sanitized"
        ],
        "objects": [
          "directional benchmarks",
          "top-down proxy cohorts",
          "hypothesis-driven estimates"
        ],
        "closers": [
          "pending client ERP access.",
          "in the Appendix backup.",
          "for directional alignment."
        ],
        "translation": "SYN-C: \"The client didn’t send the spreadsheet, so we guessed.\""
      }
    ],
    "whosaid": [
      {
        "quote": "\"I have 1.4 million Marriott Bonvoy points, 380 airline drink vouchers, and zero idea what my own living room looks like.\"",
        "roles": [
          "MBB Engagement Manager",
          "Local Bakery Owner",
          "Public School Teacher",
          "Park Ranger"
        ],
        "answer": 0,
        "bio": "Hasn’t cooked a meal on a weekday since 2019."
      },
      {
        "quote": "\"If you put two arrows pointing into a circle, you can charge an extra $250,000 for ‘Flywheel Strategy.’\"",
        "roles": [
          "Senior Strategy Partner",
          "1st-Year Business Analyst",
          "Client IT Admin",
          "HR Benefits Specialist"
        ],
        "answer": 0,
        "bio": "Master of the $50,000 Venn diagram."
      },
      {
        "quote": "\"Why did we pay your firm $800k just to put my own team’s ideas into prettier blue boxes?\"",
        "roles": [
          "Disillusioned Client Director",
          "Consulting Recruiter",
          "Slide Formatting Specialist",
          "Airport Gate Agent"
        ],
        "answer": 0,
        "bio": "Because the Board only listens when a 24-year-old in a suit says it."
      },
      {
        "quote": "\"Can we align the 47 chevron arrows on Slide 82 by 1 pixel before our 8 AM flight?\"",
        "roles": [
          "Perfectionist Associate",
          "Client Warehouse Manager",
          "Tax Auditor",
          "Generated by an LLM"
        ],
        "answer": 0,
        "bio": "Knows every PowerPoint keyboard shortcut by muscle memory."
      }
    ],
    "jeopardy": [
      {
        "name": "SLIDE CRAFT",
        "clues": [
          {
            "val": 200,
            "clue": "The four-letter acronym meaning \"Mutually Exclusive, Collectively Exhaustive.\"",
            "choices": [
              "What is MECE?",
              "What is ASAP?",
              "What is FIFO?",
              "What is YOLO?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "The four-quadrant chart where the top-right box is magically where the client wants to be.",
            "choices": [
              "What is a 2×2 Matrix?",
              "What is a Scattergram?",
              "What is a Histogram?",
              "What is a Bar Graph?"
            ],
            "answer": 0,
            "dailyDouble": true
          },
          {
            "val": 600,
            "clue": "The 90-page graveyard at the back of the deck where uncomfortable math goes to hide.",
            "choices": [
              "What is the Appendix?",
              "What is the Cover Page?",
              "What is the Bio Slide?",
              "What is the Agenda?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "ROAD WARRIOR",
        "clues": [
          {
            "val": 200,
            "clue": "The weekly Monday-to-Thursday travel cadence of an active client engagement.",
            "choices": [
              "What is 3-4-5?",
              "What is 9-to-5?",
              "What is WFH?",
              "What is Sabbatical?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "The percentage of your week billed to a client code—drop below 85% and Staffing calls.",
            "choices": [
              "What is Utilization?",
              "What is Attrition?",
              "What is Valuation?",
              "What is Inflation?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "Unpaid purgatory between client projects where you make internal decks nobody reads.",
            "choices": [
              "What is The Beach?",
              "What is Partner Track?",
              "What is SteerCo?",
              "What is Offsite?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "BILLABLE LORE",
        "clues": [
          {
            "val": 200,
            "clue": "The client executive committee that meets biweekly to nod at your status traffic lights.",
            "choices": [
              "What is SteerCo?",
              "What is HR?",
              "What is Legal?",
              "What is Facilities?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "Asking the client for their own data so you can sell it back to them as \"External Insights.\"",
            "choices": [
              "What is Borrowing Their Watch?",
              "What is Cold Calling?",
              "What is Due Diligence?",
              "What is Benchmarking?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "The strict \"Up or Out\" promotion policy that weeds out 80% of every analyst class.",
            "choices": [
              "What is Counsel-to-Leave?",
              "What is Tenure?",
              "What is Flex Time?",
              "What is Profit Share?"
            ],
            "answer": 0
          }
        ]
      }
    ],
    "odd": [
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real management consulting terms. Spot the fake:",
        "items": [
          {
            "text": "MECE Framework",
            "isOdd": false,
            "reason": "Real: Mutually Exclusive, Collectively Exhaustive."
          },
          {
            "text": "Boiling the Ocean",
            "isOdd": false,
            "reason": "Real: Taking on an impossibly broad scope."
          },
          {
            "text": "Burning Platform",
            "isOdd": false,
            "reason": "Real: Urgent crisis used to justify drastic change."
          },
          {
            "text": "Diagonal Synergy Hammock",
            "isOdd": true,
            "reason": "FAKE: Consultants never rest in hammocks."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are classic MBB consulting traps. Spot the healthy boundary:",
        "items": [
          {
            "text": "Billing 65 hours a week while claiming you \"only work 45\"",
            "isOdd": false,
            "reason": "Trap: Eating hours to look efficient."
          },
          {
            "text": "Taking a direct flight home Thursday evening instead of staying for optional drinks",
            "isOdd": true,
            "reason": "HEALTHY BOUNDARY: Going home to your actual life!"
          },
          {
            "text": "Redoing 60 slides because the Partner preferred Navy over Royal Blue",
            "isOdd": false,
            "reason": "Trap: Color-palette tyranny."
          },
          {
            "text": "Checking client emails while boarding a flight",
            "isOdd": false,
            "reason": "Trap: Airplane-mode denial."
          }
        ]
      },
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real strategy terms. Spot the impostor:",
        "items": [
          {
            "text": "Zero-Based Budgeting",
            "isOdd": false,
            "reason": "Real: Justifying every expense from zero each cycle."
          },
          {
            "text": "Low-Hanging Fruit",
            "isOdd": false,
            "reason": "Real: Easy early wins in a turnaround."
          },
          {
            "text": "North Star Metric",
            "isOdd": false,
            "reason": "Real: Single guiding performance indicator."
          },
          {
            "text": "Origami EBITDA Folding",
            "isOdd": true,
            "reason": "FAKE: Though accounting sometimes feels like origami."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are unsustainable engagement habits. Spot the sane choice:",
        "items": [
          {
            "text": "Capping the SteerCo read-out at 12 clear slides instead of 95",
            "isOdd": true,
            "reason": "HEALTHY BOUNDARY: Respecting human attention spans!"
          },
          {
            "text": "Ordering room service at 11:30 PM four nights in a row",
            "isOdd": false,
            "reason": "Habit: Marriott lifestyle creep."
          },
          {
            "text": "Inventing a 3-letter acronym for basic common sense",
            "isOdd": false,
            "reason": "Habit: Acronym inflation."
          },
          {
            "text": "Working through your PTO from a beach chair",
            "isOdd": false,
            "reason": "Habit: Fake vacation."
          }
        ]
      }
    ],
    "gauntlet": [
      {
        "title": "The 120-Slide SteerCo Monster",
        "speaker": "PARTNER ARTHUR",
        "bg": "#F3E8FF",
        "speech": "Client CEO only has 20 minutes tomorrow, so let’s expand our deck to 120 slides to show rigor!",
        "hotspotA": {
          "x": 64,
          "y": 34,
          "label": "20-MIN SLOT",
          "scanText": "TRANSLATION: The CEO will read 4 slides max—putting 120 slides in front of him will make him cancel Phase 2."
        },
        "hotspotB": {
          "x": 26,
          "y": 64,
          "label": "EXEC SUMMARY",
          "scanText": "INTEL: A crisp 8-slide main deck + 112-slide Appendix satisfies both the CEO and Partner Arthur."
        },
        "left": {
          "label": "Build the full main deck",
          "preview": "Keep the partner comfortable and put every analysis into the presentation.",
          "effects": {
            "g1": 8,
            "g2": 12,
            "g3": -15,
            "g4": -18
          },
          "outcome": "The deck is comprehensive. The committee reaches slide nineteen.",
          "bot": "Nothing was omitted except the decision."
        },
        "right": {
          "label": "Cut to the decision slides",
          "preview": "Send a short main deck and warn the partner before the meeting.",
          "effects": {
            "g1": -5,
            "g2": -10,
            "g3": 12,
            "g4": 8
          },
          "outcome": "The client gets the argument. Arthur asks where the rest of the work has gone.",
          "bot": "Apparently analysis becomes invisible below fifty pages."
        },
        "power": {
          "label": "Use a short decision deck and a sourced appendix",
          "preview": "Lead with the decision; make supporting analysis available for questions.",
          "effects": {
            "g1": 10,
            "g2": 10,
            "g3": 12,
            "g4": -5
          },
          "outcome": "The discussion stays on the recommendation. The appendix is opened twice, which is almost readership.",
          "bot": "All those pages finally have a supporting role."
        }
      },
      {
        "title": "Client Data Black Hole",
        "speaker": "ANALYST MAYA",
        "bg": "#E0F2FE",
        "speech": "The client’s IT team still hasn’t sent Q3 regional sales data, and our synthesis is due in 3 hours!",
        "hotspotA": {
          "x": 50,
          "y": 34,
          "label": "PUBLIC 10-K FILING",
          "scanText": "CONTEXT: Public filings and store counts can support a rough model. They cannot verify missing regional sales on their own."
        },
        "hotspotB": {
          "x": 74,
          "y": 62,
          "label": "FOOTNOTE CAVEAT",
          "scanText": "EVIDENCE: Documented assumptions, ranges and a client review make the limits visible."
        },
        "left": {
          "label": "Make up clean numbers",
          "preview": "Plug in smooth 12% growth across every region.",
          "effects": {
            "g1": 5,
            "g2": 10,
            "g3": -25,
            "g4": 10
          },
          "outcome": "The client’s CFO spots the fake regional numbers immediately.",
          "bot": "The neatest numbers have the untidiest origins."
        },
        "right": {
          "label": "Present only verified findings",
          "preview": "Show the confirmed data and make the missing input a dated decision point.",
          "effects": {
            "g1": -8,
            "g2": -8,
            "g3": 10,
            "g4": 8
          },
          "outcome": "The meeting has less to decide. The numbers it does see have sources.",
          "bot": "A smaller answer. Several fewer future apologies."
        },
        "power": {
          "label": "Build a provisional range with visible assumptions",
          "preview": "Use public evidence to estimate a range and ask the client to verify the missing inputs.",
          "effects": {
            "g1": 5,
            "g2": 5,
            "g3": 15,
            "g4": -5
          },
          "outcome": "The CFO challenges two assumptions. You revise the range before it becomes a strategy.",
          "bot": "The caveat did its job before the invoice had to."
        }
      },
      {
        "title": "Partner Track Counsel Review",
        "speaker": "MANAGING PARTNER",
        "bg": "#FEF3C7",
        "isReview": true,
        "speech": "Annual counsel! Your utilization is 96%. How will you grow firm revenue next year?",
        "hotspotA": {
          "x": 48,
          "y": 34,
          "label": "CLIENT RENEWAL",
          "scanText": "TRANSLATION: Partners care about repeat client pull-through, not raw slide volume."
        },
        "hotspotB": {
          "x": 25,
          "y": 62,
          "label": "TEAM RETENTION",
          "scanText": "INTEL: Your analysts actually want to stay on your projects."
        },
        "left": {
          "label": "Promise more utilisation",
          "preview": "Offer to stretch across two engagements to protect the revenue target.",
          "effects": {
            "g1": 15,
            "g2": 10,
            "g3": -8,
            "g4": -20
          },
          "outcome": "The partner likes the arithmetic. Your calendar is less cooperative.",
          "bot": "A percentage has quietly become a second job."
        },
        "right": {
          "label": "Ask for a protected development block",
          "preview": "Trade some client hours for a defined piece of reusable firm work.",
          "effects": {
            "g1": -12,
            "g2": -8,
            "g3": 3,
            "g4": 12
          },
          "outcome": "The proposal needs a sponsor and a measurable output. You get some capacity back.",
          "bot": "The beach apparently requires deliverables."
        },
        "power": {
          "label": "Present a renewal with a realistic staffing plan",
          "preview": "Show the extension, the margin and the people available to deliver it.",
          "effects": {
            "g1": 15,
            "g2": 12,
            "g3": 10,
            "g4": -5
          },
          "outcome": "The renewal gives the partners something to approve. Staffing gives them something to argue about.",
          "bot": "Revenue has been introduced to its delivery costs."
        }
      }
    ]
  },
  "comms": {
    "id": "comms",
    "name": "Agency & Comms",
    "shortName": "Agency",
    "icon": "📣",
    "role": "Group Creative Director",
    "accent": "#EC4899",
    "gauges": [
      {
        "key": "g1",
        "label": "CLIENT TRUST",
        "icon": "💖",
        "color": "#EC4899"
      },
      {
        "key": "g2",
        "label": "CRAFT",
        "icon": "🎨",
        "color": "#8B5CF6"
      },
      {
        "key": "g3",
        "label": "CAPACITY",
        "icon": "📐",
        "color": "#F59E0B"
      },
      {
        "key": "g4",
        "label": "SANITY",
        "icon": "🧠",
        "color": "#10B981"
      }
    ],
    "decoder": [
      {
        "sender": "Brand_CMO • Re: Campaign_Hero_v14_FINAL_FINAL.mp4",
        "quote": "“Love the direction. Our CEO has now seen it and wants the logo 40% bigger. Something more iconic, apparently.”",
        "options": [
          "A senior stakeholder wants visible proof that their feedback changed the work.",
          "They have approved the idea and are asking only for a technical resize.",
          "The production team has requested more time for a different edit.",
          "The media plan requires a new format, with additional budget already agreed."
        ],
        "answer": 0,
        "note": "The new stakeholder has entered the film. Through the logo."
      },
      {
        "sender": "PR_Crisis_Lead • 6:15 PM Friday",
        "quote": "\"Let’s draft a proactive holding statement that leans into authentic brand empathy without admitting fault.\"",
        "options": [
          "Write a 300-word non-apology saying \"We hear you, we’re listening, and we’re doing better.\"",
          "Issue a full public confession and offer immediate cash refunds to everyone.",
          "Delete all company social media accounts permanently.",
          "Blame the intern in an official press release."
        ],
        "answer": 0,
        "note": "Classic PR alchemy: maximum warmth, zero legal liability."
      },
      {
        "sender": "Account_Supervisor • Slack #client-triage",
        "quote": "\"The client has one tiny out-of-scope ask—can creative whip up 12 TikTok cutdowns by 9 AM?\"",
        "options": [
          "I promised them free rush work without a change order so please sacrifice your evening.",
          "We billed the client an extra $45,000 and pushed the deadline to next Wednesday.",
          "Feel free to say no—the client completely respects our contract boundaries.",
          "We hired three freelance editors to handle it for you."
        ],
        "answer": 0,
        "note": "\"Tiny ask\" is the deadliest phrase in agency history."
      },
      {
        "sender": "Chief_Creative_Officer • Cannes Prep",
        "quote": "\"Forget the client’s product features—this campaign is about human truth and cultural zeitgeist.\"",
        "options": [
          "I want to win a shiny award statue in France even if this ad sells zero detergent.",
          "Let’s list the detergent’s stain-removal ingredients in bold bullet points.",
          "Cut the film budget in half and run radio coupons instead.",
          "Ask the client’s legal department to write the script."
        ],
        "answer": 0,
        "note": "Cannes Lions > Q3 detergent sales."
      }
    ],
    "salad": [
      {
        "prompt": "Pitch a wildly overpriced rebrand to a skeptical CMO:",
        "starters": [
          "This campaign",
          "Our creative platform",
          "The brand"
        ],
        "verbs": [
          "ignites",
          "reimagines",
          "humanizes"
        ],
        "objects": [
          "authentic cultural zeitgeist",
          "360-degree Gen-Z storytelling",
          "purpose-driven brand love"
        ],
        "closers": [
          "across earned & paid.",
          "with viral thumb-stopping power.",
          "at the speed of culture."
        ],
        "translation": "SYN-C: \"We changed the sans-serif font and hired a trending TikTok dancer.\""
      },
      {
        "prompt": "Write a PR statement after a product recall:",
        "starters": [
          "Our brand",
          "Leadership",
          "The company"
        ],
        "verbs": [
          "is leaning into",
          "stands behind",
          "is amplifying"
        ],
        "objects": [
          "radical community transparency",
          "proactive consumer trust",
          "meaningful dialogue"
        ],
        "closers": [
          "as we evolve together.",
          "every step of the journey.",
          "with unwavering empathy."
        ],
        "translation": "SYN-C: \"We are very sorry you noticed the defect.\""
      },
      {
        "prompt": "Justify why the moodboard took two weeks:",
        "starters": [
          "Creative",
          "The art director",
          "The studio"
        ],
        "verbs": [
          "curated",
          "distilled",
          "elevated"
        ],
        "objects": [
          "visceral visual tension",
          "iconic chromatic codes",
          "bespoke tactile energy"
        ],
        "closers": [
          "for maximum brand lift.",
          "ahead of the tissue session.",
          "beyond category norms."
        ],
        "translation": "SYN-C: \"We scrolled Pinterest for 40 hours.\""
      }
    ],
    "whosaid": [
      {
        "quote": "\"It’s a bold, minimalist statement—except I need the logo in all four corners, a QR code, and a starburst price tag.\"",
        "roles": [
          "Brand Client Marketing VP",
          "Executive Creative Director",
          "Typography Purist",
          "Film Cinematographer"
        ],
        "answer": 0,
        "bio": "Thinks white space is \"wasted real estate.\""
      },
      {
        "quote": "\"We can’t measure ROI in dollars—we measure it in cultural resonance and earned impressions!\"",
        "roles": [
          "PR & Brand Strategist",
          "Company CFO",
          "Performance Media Buyer",
          "Procurement Officer"
        ],
        "answer": 0,
        "bio": "Allergic to spreadsheets with conversion metrics."
      },
      {
        "quote": "\"I already told the client we’d deliver all 15 revisions by tomorrow morning—hope that’s cool with studio!\"",
        "roles": [
          "People-Pleasing Account Exec",
          "Lead Motion Designer",
          "Agency Finance Director",
          "Copywriter at 7 PM"
        ],
        "answer": 0,
        "bio": "Never met a scope-creep request he couldn’t say yes to."
      },
      {
        "quote": "\"Let’s synergize our holistic omnichannel storytelling ecosystem to disrupt consumer mindshare.\"",
        "roles": [
          "Actually Generated by an LLM",
          "Don Draper",
          "Indie Zine Editor",
          "Sound Designer"
        ],
        "answer": 0,
        "bio": "Zero human emotion detected in this pitch."
      }
    ],
    "jeopardy": [
      {
        "name": "CLIENT FEEDBACK",
        "clues": [
          {
            "val": 200,
            "clue": "The four-word agency cliché demanding the brand emblem consume half the screen.",
            "choices": [
              "What is “Make the logo bigger”?",
              "What is \"Cut the copy\"?",
              "What is \"Ship it now\"?",
              "What is \"Less color\"?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "When a \"small tweak\" quietly balloons into three unpaid weeks of extra deliverables.",
            "choices": [
              "What is Scope Creep?",
              "What is A/B Testing?",
              "What is Earned Media?",
              "What is Retargeting?"
            ],
            "answer": 0,
            "dailyDouble": true
          },
          {
            "val": 600,
            "clue": "An informal early creative check-in where the client still somehow demands finished TV spots.",
            "choices": [
              "What is a Tissue Session?",
              "What is a Post-Mortem?",
              "What is an Upfront?",
              "What is a Wrap Party?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "PR SPIN CYCLE",
        "clues": [
          {
            "val": 200,
            "clue": "Releasing bad news at 5:30 PM before a weekend so journalists miss it.",
            "choices": [
              "What is a Friday News Dump?",
              "What is Newsjacking?",
              "What is Embargoing?",
              "What is Pitching?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "Free news coverage you didn’t pay for—or a polite way to say \"we had zero ad budget.\"",
            "choices": [
              "What is Earned Media?",
              "What is Paid Search?",
              "What is Out-of-Home?",
              "What is Native Ad?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "A pre-written bland statement kept on ice until a celebrity spokesperson tweets something wild.",
            "choices": [
              "What is a Holding Statement?",
              "What is a Manifesto?",
              "What is a Tagline?",
              "What is a Slogan?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "AGENCY LIFE",
        "clues": [
          {
            "val": 200,
            "clue": "The file naming convention after v4_FINAL_REAL_USE_THIS_ONE.pdf.",
            "choices": [
              "What is v4_FINAL_v2?",
              "What is v1_Draft?",
              "What is Archive?",
              "What is Readme?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "The annual French beach festival where agencies win statues for ads that ran once at 3 AM.",
            "choices": [
              "What is Cannes Lions?",
              "What is Sundance?",
              "What is Coachella?",
              "What is SXSW?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "Unpaid speculative creative pitches where four agencies burn $100k fighting for one account.",
            "choices": [
              "What is a Bake-Off?",
              "What is a Sprint?",
              "What is a Soft Launch?",
              "What is a Retainer?"
            ],
            "answer": 0
          }
        ]
      }
    ],
    "odd": [
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real Advertising / PR terms. Spot the fake:",
        "items": [
          {
            "text": "Tissue Session",
            "isOdd": false,
            "reason": "Real: Early rough-concept creative review."
          },
          {
            "text": "Newsjacking",
            "isOdd": false,
            "reason": "Real: Piggybacking a brand onto breaking news."
          },
          {
            "text": "Earned Media",
            "isOdd": false,
            "reason": "Real: Organic press or social buzz."
          },
          {
            "text": "Bespoke Eyeball Marinating",
            "isOdd": true,
            "reason": "FAKE: Please do not marinate eyeballs."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are classic agency burnout habits. Spot the healthy boundary:",
        "items": [
          {
            "text": "Sending a polite Scope Change Order before starting 12 extra videos",
            "isOdd": true,
            "reason": "HEALTHY BOUNDARY: Get paid for extra work!"
          },
          {
            "text": "Exporting v19_FINAL_FINAL at 2:30 AM on a Sunday",
            "isOdd": false,
            "reason": "Agency trap: Unpaid weekend crunch."
          },
          {
            "text": "Agreeing to \"just one quick rush mockup\" during dinner",
            "isOdd": false,
            "reason": "Agency trap: Instant scope creep."
          },
          {
            "text": "Pretending the client’s terrible font choice is \"subversive\"",
            "isOdd": false,
            "reason": "Agency trap: Survival gaslighting."
          }
        ]
      },
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real media/comms terms. Spot the impostor:",
        "items": [
          {
            "text": "Share of Voice",
            "isOdd": false,
            "reason": "Real: Brand’s visibility compared to competitors."
          },
          {
            "text": "Above the Fold",
            "isOdd": false,
            "reason": "Real: Content visible before scrolling."
          },
          {
            "text": "Holding Statement",
            "isOdd": false,
            "reason": "Real: Initial crisis comms response."
          },
          {
            "text": "Subliminal Carousel Synergy",
            "isOdd": true,
            "reason": "FAKE: Pure pitch-deck fluff."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are agency dysfunctions. Spot the sane practice:",
        "items": [
          {
            "text": "Consolidating all client notes into ONE unified round of feedback",
            "isOdd": true,
            "reason": "HEALTHY BOUNDARY: Stops 14 conflicting emails!"
          },
          {
            "text": "Letting 11 client stakeholders each rewrite the headline",
            "isOdd": false,
            "reason": "Dysfunction: Design by committee."
          },
          {
            "text": "Entering a free spec pitch with zero creative kill-fee",
            "isOdd": false,
            "reason": "Dysfunction: Free labor."
          },
          {
            "text": "Apologizing when the client misses their own approval deadline",
            "isOdd": false,
            "reason": "Dysfunction: Agency guilt reflex."
          }
        ]
      }
    ],
    "gauntlet": [
      {
        "title": "The \"Make It Pop\" Rush",
        "speaker": "CLIENT CMO",
        "bg": "#FCE7F3",
        "speech": "Love the spot! Just swap the music, add 4 product claims, and make the logo 50% larger by 9 AM!",
        "hotspotA": {
          "x": 64,
          "y": 34,
          "label": "CONTRACT SOW",
          "scanText": "TRANSLATION: The Statement of Work includes 2 revision rounds—this is Round 6!"
        },
        "hotspotB": {
          "x": 26,
          "y": 64,
          "label": "A/B TEST SPLIT",
          "scanText": "INTEL: Offering an A/B social cut lets the CMO get her big logo without ruining the hero film."
        },
        "left": {
          "label": "Absorb the rush work",
          "preview": "Keep the client deadline by asking studio to work late.",
          "effects": {
            "g1": 15,
            "g2": -15,
            "g3": -18,
            "g4": -15
          },
          "outcome": "The changes ship. The studio loses another evening and the original idea loses some of its shape.",
          "bot": "The revision was free. Only the labour cost money."
        },
        "right": {
          "label": "Protect the current scope",
          "preview": "Offer the agreed film and move additional changes to a new approval.",
          "effects": {
            "g1": -12,
            "g2": 10,
            "g3": 12,
            "g4": 8
          },
          "outcome": "The account team handles the friction. Studio gets to finish what was commissioned.",
          "bot": "The contract has entered the conversation. Mood deteriorates."
        },
        "power": {
          "label": "Price two cuts with a delivery plan",
          "preview": "Protect the hero film and cost a second cut with time and resource confirmed.",
          "effects": {
            "g1": 10,
            "g2": 12,
            "g3": 10,
            "g4": -5
          },
          "outcome": "The client gets a choice and a price. Production still has to schedule the second cut.",
          "bot": "More versions. Also, for once, more money."
        }
      },
      {
        "title": "The Influencer Crisis",
        "speaker": "PR LEAD",
        "bg": "#FEF3C7",
        "speech": "Our brand ambassador just posted a rant trashing our product on TikTok! 400k views already!",
        "hotspotA": {
          "x": 50,
          "y": 34,
          "label": "SIGNED AGREEMENT",
          "scanText": "CONTEXT: The contract sets a review process. Any termination or recovery claim needs the relevant facts and terms checked."
        },
        "hotspotB": {
          "x": 74,
          "y": 62,
          "label": "PRODUCT COMPLAINT",
          "scanText": "EVIDENCE: The creator describes a specific product issue. The product team can check it before anyone promises a fix."
        },
        "left": {
          "label": "Reply publicly before verification",
          "preview": "Post a firm defence of the product to reassure the client.",
          "effects": {
            "g1": 5,
            "g2": -10,
            "g3": -8,
            "g4": -15
          },
          "outcome": "The statement is fast. Questions about the actual complaint are faster.",
          "bot": "Confidence has outrun the product team."
        },
        "right": {
          "label": "Pause scheduled posts and establish the facts",
          "preview": "Stop amplification, contact the creator and ask the product team for a check.",
          "effects": {
            "g1": -5,
            "g2": 5,
            "g3": -8,
            "g4": -5
          },
          "outcome": "The client wants a public answer now. You get the facts needed to write one.",
          "bot": "Silence has a deadline. Investigation has an owner."
        },
        "power": {
          "label": "Coordinate a holding response and a fact check",
          "preview": "Acknowledge the concern, pause promotion and set a specific update time with the responsible teams.",
          "effects": {
            "g1": 10,
            "g2": 8,
            "g3": -8,
            "g4": 5
          },
          "outcome": "The issue remains real. The response now has an owner, a clock and fewer invented promises.",
          "bot": "The crisis did not become an award entry. It became manageable."
        }
      },
      {
        "title": "Annual Agency Pitch Review",
        "speaker": "HOLDING CO CEO",
        "bg": "#F3E8FF",
        "isReview": true,
        "speech": "Year-end review! Margins are tight. How is your group balancing awards, client retention, and burn?",
        "hotspotA": {
          "x": 48,
          "y": 34,
          "label": "RETAINER RENEWAL",
          "scanText": "TRANSLATION: Holding company cares about 100% client retention + zero unbilled overages."
        },
        "hotspotB": {
          "x": 25,
          "y": 62,
          "label": "SHORTLIST BUZZ",
          "scanText": "INTEL: Your flagship campaign just made the Cannes shortlist."
        },
        "left": {
          "label": "Lead with the awards shortlist",
          "preview": "Make the case for reputation and craft before finance asks about recovery.",
          "effects": {
            "g1": 3,
            "g2": 15,
            "g3": -5,
            "g4": -8
          },
          "outcome": "The shortlist lands well. The next question is still about margin.",
          "bot": "The trophy is not a billing code."
        },
        "right": {
          "label": "Offer more pitches to fill the pipeline",
          "preview": "Commit the team to additional speculative work.",
          "effects": {
            "g1": 10,
            "g2": -10,
            "g3": -20,
            "g4": -15
          },
          "outcome": "The new-business pipeline looks busy. The studio calendar looks indicted.",
          "bot": "The pitch has not been won. The evenings have already been spent."
        },
        "power": {
          "label": "Show renewal, recovery and team capacity",
          "preview": "Link the work to retained revenue, billed changes and a delivery plan the team can survive.",
          "effects": {
            "g1": 15,
            "g2": 10,
            "g3": 10,
            "g4": 5
          },
          "outcome": "The review can connect the creative work to a viable business. The targets are still ambitious.",
          "bot": "The finance director and the art director dislike different parts. Progress."
        }
      }
    ]
  },
  "vc": {
    "id": "vc",
    "name": "VC",
    "shortName": "VC",
    "icon": "🦄",
    "role": "Investment Partner",
    "accent": "#10B981",
    "gauges": [
      {
        "key": "g1",
        "label": "CAPITAL",
        "icon": "💵",
        "color": "#10B981"
      },
      {
        "key": "g2",
        "label": "REPUTATION",
        "icon": "🧵",
        "color": "#06B6D4"
      },
      {
        "key": "g3",
        "label": "LP TRUST",
        "icon": "🏛️",
        "color": "#F59E0B"
      },
      {
        "key": "g4",
        "label": "JUDGEMENT",
        "icon": "🔥",
        "color": "#EF4444"
      }
    ],
    "decoder": [
      {
        "sender": "GP_Marc • Re: Seed Round Pass Email",
        "quote": "“We love the founder-market fit. No next step from us, but do keep sending your updates. Let’s stay close!”",
        "options": [
          "Hard pass. Come back only if Andreessen leads your Series A at 10x the valuation.",
          "We are interested, but need a specific customer milestone before deciding.",
          "Please send us your product roadmap so we can invest next Tuesday.",
          "We want to join your board of directors immediately."
        ],
        "answer": 0,
        "note": "\"Let’s stay close\" = polite VC code for \"I am archiving this thread forever.\""
      },
      {
        "sender": "VC_Influencer • 14-Part X Thread",
        "quote": "\"Here’s what a $19 artisanal oat-milk matcha taught me about B2B vertical SaaS defensibility 🧵👇\"",
        "options": [
          "I have zero deals closing this month so I am farming engagement on social media.",
          "I just discovered a breakthrough mathematical theorem for enterprise pricing.",
          "Our fund is returning 100% of our management fees to Limited Partners.",
          "I am retiring from venture capital to open a coffee shop."
        ],
        "answer": 0,
        "note": "Engagement farming on Sand Hill Road."
      },
      {
        "sender": "Associate_Devon • Monday Partner Sync",
        "quote": "\"Three Tier-1 funds are circling the data room—the party round is oversubscribed and closing tonight!\"",
        "options": [
          "We are about to FOMO into a $60M valuation with zero due diligence because of rumors.",
          "We spent six months auditing their customer contracts and unit economics.",
          "Nobody else wants to invest in this company so we get a discount.",
          "The founders asked us to take our time until next quarter."
        ],
        "answer": 0,
        "note": "FOMO is the strongest force in Silicon Valley physics."
      },
      {
        "sender": "Portfolio_Founder • Monthly Investor Update",
        "quote": "\"We’re intentionally prioritizing community velocity over near-term monetization as we extend runway.\"",
        "options": [
          "We have zero paying customers, burned half the cash, and need a bridge round.",
          "Our net profit doubled this quarter and we are paying dividends.",
          "We just signed a $10M enterprise contract with Fortune 500 buyers.",
          "We are acquiring our biggest competitor in an all-cash deal."
        ],
        "answer": 0,
        "note": "\"Community velocity\" = lots of free Discord users, $0 ARR."
      }
    ],
    "salad": [
      {
        "prompt": "Write a viral X/Twitter post announcing a Seed investment:",
        "starters": [
          "We will",
          "Our partners will",
          "The fund will"
        ],
        "verbs": [
          "double down on",
          "back",
          "lead"
        ],
        "objects": [
          "category-defining AI agents",
          "non-consensus founder DNA",
          "10x vertical SaaS rails"
        ],
        "closers": [
          "for the next decade.",
          "from day zero.",
          "with massive TAM tailwinds."
        ],
        "translation": "SYN-C: \"We wrote a $500k check into a 3-slide pitch deck.\""
      },
      {
        "prompt": "Explain a 70% markdown to your Limited Partners:",
        "starters": [
          "Portfolio teams",
          "Our fund partners",
          "Founders"
        ],
        "verbs": [
          "are calibrating",
          "are extending",
          "are sharpening"
        ],
        "objects": [
          "default-alive unit economics",
          "disciplined burn multiples",
          "post-ZIRP resilience"
        ],
        "closers": [
          "ahead of the next cycle.",
          "for durable compounding.",
          "with strong governance."
        ],
        "translation": "SYN-C: \"Valuation bubbles popped, please don’t pull your Fund IV commitment.\""
      },
      {
        "prompt": "Pass on a founder while keeping optionality:",
        "starters": [
          "Our partnership",
          "The investment team",
          "The fund"
        ],
        "verbs": [
          "loves",
          "is tracking",
          "admires"
        ],
        "objects": [
          "your authentic grit",
          "early wedge traction",
          "the macro secular shift"
        ],
        "closers": [
          "and wants to stay close!",
          "for Series A inflection!",
          "as metrics mature!"
        ],
        "translation": "SYN-C: \"No.\""
      }
    ],
    "whosaid": [
      {
        "quote": "\"We don’t look at revenue—revenue is a lagging indicator that distracts from pure founder aura!\"",
        "roles": [
          "Sand Hill Road General Partner",
          "Traditional Bank Loan Officer",
          "Bootstrapped SaaS Founder",
          "IRS Tax Auditor"
        ],
        "answer": 0,
        "bio": "Invested in four different Web3 dog-walking apps in 2021."
      },
      {
        "quote": "\"Could you hop on a quick 15-minute intro call so I can pick your brain and ghost you for six months?\"",
        "roles": [
          "VC Analyst Filling the Pipeline",
          "Series C CFO",
          "Enterprise Procurement Lead",
          "Patent Attorney"
        ],
        "answer": 0,
        "bio": "Calls it \"sourcing proprietary deal flow.\""
      },
      {
        "quote": "\"We’re pivoting from consumer crypto to enterprise AI—same team, same office, new pitch deck!\"",
        "roles": [
          "Serial Pivot Founder",
          "Pension Fund LP",
          "SEC Enforcement Lawyer",
          "Hardware Supply Lead"
        ],
        "answer": 0,
        "bio": "Changed the domain name in 11 minutes."
      },
      {
        "quote": "\"When do we actually get our cash distributions back instead of paper markups?\"",
        "roles": [
          "University Endowment LP",
          "Hype-Cycle Seed GP",
          "Podcast Host VC",
          "Generated by an LLM"
        ],
        "answer": 0,
        "bio": "Tired of hearing about \"TVPI\" instead of actual DPI cash."
      }
    ],
    "jeopardy": [
      {
        "name": "TERM SHEET TRAP",
        "clues": [
          {
            "val": 200,
            "clue": "The startup metric measuring how many months until the bank account hits zero.",
            "choices": [
              "What is Runway?",
              "What is Churn?",
              "What is Dilution?",
              "What is Vesting?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "A crowded seed round with 18 micro-funds where nobody actually helps the founder.",
            "choices": [
              "What is a Party Round?",
              "What is a Down Round?",
              "What is an IPO?",
              "What is a Buyout?"
            ],
            "answer": 0,
            "dailyDouble": true
          },
          {
            "val": 600,
            "clue": "Raising new money at a lower valuation than your previous round—the ultimate VC ego bruise.",
            "choices": [
              "What is a Down Round?",
              "What is a Bridge?",
              "What is a SAFE Note?",
              "What is Liquidity?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "SAND HILL SLANG",
        "clues": [
          {
            "val": 200,
            "clue": "Uninvested cash sitting in a venture fund waiting to be deployed.",
            "choices": [
              "What is Dry Powder?",
              "What is Cold Storage?",
              "What is Seed Corn?",
              "What is Soft Cap?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "The giant market-size number on Slide 4 that magically equals $100 billion for every startup.",
            "choices": [
              "What is TAM?",
              "What is CAC?",
              "What is LTV?",
              "What is NPS?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "A startup valued at over $1 billion—now mostly mythical creatures.",
            "choices": [
              "What is a Unicorn?",
              "What is a Zebra?",
              "What is a Phoenix?",
              "What is a Centaur?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "LP REALITY CHECK",
        "clues": [
          {
            "val": 200,
            "clue": "The institutional investors (pensions, endowments) whose money VCs actually invest.",
            "choices": [
              "What are LPs?",
              "What are GPs?",
              "What are Angels?",
              "What are Scouts?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "Actual cash returned to investors—the only metric LPs care about right now.",
            "choices": [
              "What is DPI?",
              "What is FOMO?",
              "What is ARR?",
              "What is DAU?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "The standard Y Combinator legal document used to wire seed money in five minutes.",
            "choices": [
              "What is a SAFE?",
              "What is an S-1?",
              "What is a 10-K?",
              "What is an NDA?"
            ],
            "answer": 0
          }
        ]
      }
    ],
    "odd": [
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real Venture Capital terms. Spot the fake:",
        "items": [
          {
            "text": "Default Alive",
            "isOdd": false,
            "reason": "Real: Startup reaches profitability before cash runs out."
          },
          {
            "text": "Liquidation Preference",
            "isOdd": false,
            "reason": "Real: Who gets paid first in an exit."
          },
          {
            "text": "Bridge Round",
            "isOdd": false,
            "reason": "Real: Interim funding between major rounds."
          },
          {
            "text": "Decacorn Vibe Tranche",
            "isOdd": true,
            "reason": "FAKE: Pure Sand Hill parody."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are classic VC FOMO traps. Spot the healthy discipline:",
        "items": [
          {
            "text": "Actually reading the customer contracts before wiring $4M",
            "isOdd": true,
            "reason": "HEALTHY DISCIPLINE: Basic due diligence!"
          },
          {
            "text": "Signing a term sheet in a sauna after a 4-minute pitch",
            "isOdd": false,
            "reason": "FOMO trap: Bubble-era hubris."
          },
          {
            "text": "Ghosting founders for 3 months after asking for their data room",
            "isOdd": false,
            "reason": "FOMO trap: VC courtesy blackout."
          },
          {
            "text": "Tweeting 19 threads a day instead of helping portfolio companies",
            "isOdd": false,
            "reason": "FOMO trap: Main-character syndrome."
          }
        ]
      },
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real startup/VC metrics. Spot the impostor:",
        "items": [
          {
            "text": "Burn Multiple",
            "isOdd": false,
            "reason": "Real: Net cash burned divided by net new ARR."
          },
          {
            "text": "Pro-Rata Rights",
            "isOdd": false,
            "reason": "Real: Right to maintain ownership in future rounds."
          },
          {
            "text": "ZIRP Phenomenon",
            "isOdd": false,
            "reason": "Real: Zero Interest Rate Policy boom era."
          },
          {
            "text": "Hyper-Capillary Seed Synergy",
            "isOdd": true,
            "reason": "FAKE: Totally fabricated."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are toxic venture behaviors. Spot the sane habit:",
        "items": [
          {
            "text": "Giving a founder a clear, respectful \"No\" within 48 hours",
            "isOdd": true,
            "reason": "HEALTHY BOUNDARY: Respecting founder time!"
          },
          {
            "text": "Pressuring a profitable SaaS to burn $20M chasing fake growth",
            "isOdd": false,
            "reason": "Toxic behavior: Blitzscaling into a cliff."
          },
          {
            "text": "Taking credit for a company you passed on at Seed",
            "isOdd": false,
            "reason": "Toxic behavior: Revisionist VC history."
          },
          {
            "text": "Scheduling 6 AM pitch breakfasts on Sundays",
            "isOdd": false,
            "reason": "Toxic behavior: Hustle theater."
          }
        ]
      }
    ],
    "gauntlet": [
      {
        "title": "The 24-Hour FOMO Term Sheet",
        "speaker": "ASSOCIATE DEVON",
        "bg": "#DCFCE7",
        "speech": "Hot AI wrapper startup! Three rival GPs are bidding—founder says sign the $50M cap SAFE in 2 hours or walk!",
        "hotspotA": {
          "x": 64,
          "y": 34,
          "label": "STRIPE LOGS",
          "scanText": "TRANSLATION: 90% of their revenue is one single month-to-month pilot contract that cancels Friday."
        },
        "hotspotB": {
          "x": 26,
          "y": 64,
          "label": "PRO-RATA OPTION",
          "scanText": "EVIDENCE: The fund can propose a smaller allocation subject to customer checks. Pro-rata rights require agreement; they are not a refund."
        },
        "left": {
          "label": "Wire $5M immediately",
          "preview": "Beat the rival funds with a zero-diligence term sheet!",
          "effects": {
            "g1": -25,
            "g2": 20,
            "g3": -20,
            "g4": -20
          },
          "outcome": "The pilot customer churns on Friday. Your LPs are furious.",
          "bot": "The speed of the wire has exceeded the speed of the thinking."
        },
        "right": {
          "label": "Pass privately on this deadline",
          "preview": "Explain that the fund cannot price the risk in two hours.",
          "effects": {
            "g1": 12,
            "g2": -8,
            "g3": 8,
            "g4": 12
          },
          "outcome": "You retain the capital and lose the allocation. Whether it was a missed winner remains unknown.",
          "bot": "The spreadsheet calls this discipline until the valuation goes up."
        },
        "power": {
          "label": "Offer a smaller conditional allocation",
          "preview": "Cap the exposure and make customer diligence a condition before funding.",
          "effects": {
            "g1": -10,
            "g2": 5,
            "g3": 12,
            "g4": 15
          },
          "outcome": "The founder gets a concrete offer with conditions. You still own the risk if you proceed.",
          "bot": "An option is useful. It is not immunity."
        }
      },
      {
        "title": "Portfolio Bridge Round Crisis",
        "speaker": "PORTFOLIO FOUNDER",
        "bg": "#FEF3C7",
        "speech": "We have 5 weeks of cash left! Lead a $3M bridge round or our flagship startup shuts down!",
        "hotspotA": {
          "x": 50,
          "y": 34,
          "label": "BURN RATE TABLE",
          "scanText": "CONTEXT: The cost model shows a lower burn if non-core work stops. The sales and retention assumptions still need testing."
        },
        "hotspotB": {
          "x": 74,
          "y": 62,
          "label": "CO-INVESTOR SYNDICATE",
          "scanText": "EVIDENCE: Other investors will discuss a shared bridge if the founder agrees measurable spending and revenue milestones."
        },
        "left": {
          "label": "Fund the whole $3M solo",
          "preview": "Pour good money after bad with zero restructuring.",
          "effects": {
            "g1": -25,
            "g2": 5,
            "g3": -20,
            "g4": -15
          },
          "outcome": "They burn through the $3M in four months anyway.",
          "bot": "The runway is longer. The direction has not changed."
        },
        "right": {
          "label": "Decline more capital; support an orderly plan",
          "preview": "Tell the founder the fund will not lead and help assess the remaining options.",
          "effects": {
            "g1": 10,
            "g2": -12,
            "g3": -5,
            "g4": 8
          },
          "outcome": "The relationship takes a hit. Management still has to decide what can continue within the cash left.",
          "bot": "A runway is measured in weeks even when the update uses adjectives."
        },
        "power": {
          "label": "Agree a staged bridge with operating milestones",
          "preview": "Share the investment with willing insiders and release capital against defined progress.",
          "effects": {
            "g1": -15,
            "g2": 5,
            "g3": 12,
            "g4": 12
          },
          "outcome": "The company has more time and clear conditions. The operating plan still has to work.",
          "bot": "The bridge reaches the next milestone. It does not automatically reach profitability."
        }
      },
      {
        "title": "LP Annual General Meeting",
        "speaker": "ENDOWMENT LP BOARD",
        "bg": "#F3E8FF",
        "isReview": true,
        "speech": "Annual LP meeting! With DPI scarce across venture, why should we commit $50M to your Fund IV?",
        "hotspotA": {
          "x": 48,
          "y": 34,
          "label": "DPI CASH LEDGER",
          "scanText": "TRANSLATION: Institutional LPs want real cash exits and disciplined valuations—not Twitter followers."
        },
        "hotspotB": {
          "x": 25,
          "y": 62,
          "label": "SECONDARY SALE",
          "scanText": "INTEL: You trimmed 15% of your top winner via a secondary sale to lock in real cash returns."
        },
        "left": {
          "label": "Show off your X follower count",
          "preview": "\"Look at our viral thought-leadership impressions!\"",
          "effects": {
            "g1": -15,
            "g2": 20,
            "g3": -25,
            "g4": -10
          },
          "outcome": "The endowment CIO closes her notebook and walks out.",
          "bot": "The followers cannot be distributed to Limited Partners."
        },
        "right": {
          "label": "Explain the liquidity constraints plainly",
          "preview": "Show what is delayed, why and which exits remain plausible.",
          "effects": {
            "g1": -5,
            "g2": -5,
            "g3": 5,
            "g4": 8
          },
          "outcome": "The LPs appreciate the clarity. They would appreciate cash more.",
          "bot": "An honest explanation is not a distribution."
        },
        "power": {
          "label": "Present realised cash and the remaining exposure",
          "preview": "Show actual distributions, valuation assumptions and the concentration risk still in the fund.",
          "effects": {
            "g1": 15,
            "g2": 8,
            "g3": 18,
            "g4": 10
          },
          "outcome": "The LPs can assess the record. Several request a second meeting before committing.",
          "bot": "A real cash return has reduced the required number of metaphors."
        }
      }
    ]
  },
  "entertainment": {
    "id": "entertainment",
    "name": "Entertainment",
    "shortName": "Entertainment",
    "icon": "🎬",
    "role": "SVP of Packaging & IP",
    "accent": "#F59E0B",
    "gauges": [
      {
        "key": "g1",
        "label": "GREENLIGHT",
        "icon": "🟢",
        "color": "#10B981"
      },
      {
        "key": "g2",
        "label": "TALENT TRUST",
        "icon": "🌟",
        "color": "#F59E0B"
      },
      {
        "key": "g3",
        "label": "BUDGET",
        "icon": "🎞️",
        "color": "#06B6D4"
      },
      {
        "key": "g4",
        "label": "BUZZ",
        "icon": "📸",
        "color": "#EC4899"
      }
    ],
    "decoder": [
      {
        "sender": "Studio_Head • Re: Original Sci-Fi Spec Script",
        "quote": "\"Obsessed with the voice! Just wondering—is there any pre-existing board-game IP we can bolt onto this?\"",
        "options": [
          "We are terrified of original ideas—turn this drama into a Connect-Four cinematic universe.",
          "We are greenlighting your original script tomorrow with full final-cut privilege.",
          "Double the writer’s room budget and remove all brand placements.",
          "Release it directly in 4,000 IMAX theaters with zero marketing changes."
        ],
        "answer": 0,
        "note": "No IP = no greenlight in modern Hollywood."
      },
      {
        "sender": "A-List_Agent • 11:30 PM Text",
        "quote": "\"My client loves the character, he just wants to co-produce, rewrite Act 3, and shoot only in Mallorca.\"",
        "options": [
          "Say yes to every demand or my client walks and your financing collapses.",
          "My client is happy to work for scale pay in a rainy parking lot.",
          "We have zero notes on the script and trust the director completely.",
          "Let’s push filming back by a year so the writer can polish Act 2."
        ],
        "answer": 0,
        "note": "Packaging power = holding the greenlight hostage."
      },
      {
        "sender": "Streamer_Content_VP • Algorithm Read-Out",
        "quote": "\"Our completion-rate telemetry shows viewers drop off at minute 4—can we move the explosion to second 8?\"",
        "options": [
          "People are folding laundry while watching—put loud noises upfront so they don’t click away.",
          "Make the opening scene a quiet 12-minute black-and-white dialogue.",
          "Cancel the show after Season 1 even though it’s #1 globally.",
          "Remove the title sequence and end credits entirely."
        ],
        "answer": 0,
        "note": "The \"second-screen laundry fold\" dictates modern Act 1 pacing."
      },
      {
        "sender": "Production_Line_Producer • Budget Memo",
        "quote": "\"We can’t afford London, so we’re dressing a warehouse in Atlanta to look like Victorian Westminster.\"",
        "options": [
          "Tax credits rule everything—we’re faking Big Ben with fog machines and CGI.",
          "We just got approved to fly 300 crew members first-class to Europe.",
          "We are building a full-scale replica of London in the desert.",
          "Every actor is taking a voluntary 50% pay cut."
        ],
        "answer": 0,
        "note": "Georgia tax incentives have played 40% of world capitals."
      }
    ],
    "salad": [
      {
        "prompt": "Pitch a reboot of a 1990s kitchen appliance to a streamer:",
        "starters": [
          "This prestige series",
          "Our packaged IP",
          "The franchise"
        ],
        "verbs": [
          "subverts",
          "elevates",
          "re-contextualizes"
        ],
        "objects": [
          "four-quadrant nostalgic IP",
          "gritty anti-hero worldbuilding",
          "multi-platform universe hooks"
        ],
        "closers": [
          "for global streaming retention.",
          "with A-list awards pedigree.",
          "ready for Season 3 spin-offs."
        ],
        "translation": "SYN-C: \"It’s a dark, gritty origin story about the Brave Little Toaster.\""
      },
      {
        "prompt": "Explain a $25M reshoot budget overrun to the Studio CFO:",
        "starters": [
          "Post-production",
          "The director",
          "Our creative team"
        ],
        "verbs": [
          "is calibrating",
          "is sharpening",
          "is unlocking"
        ],
        "objects": [
          "test-screening emotional resonance",
          "third-act spectacle velocity",
          "international box-office appeal"
        ],
        "closers": [
          "ahead of summer tentpole.",
          "via targeted pick-up shoots.",
          "with VFX optimization."
        ],
        "translation": "SYN-C: \"Test audiences hated the ending, so we have to film a new one.\""
      },
      {
        "prompt": "Placate an A-list star’s talent agency:",
        "starters": [
          "The studio",
          "Our leadership",
          "This package"
        ],
        "verbs": [
          "champions",
          "protects",
          "amplifies"
        ],
        "objects": [
          "singular auteur vision",
          "above-the-title billing",
          "bespoke creative autonomy"
        ],
        "closers": [
          "across all global territories.",
          "with full awards campaign.",
          "from day one."
        ],
        "translation": "SYN-C: \"Put his name in bigger letters on the poster than the movie title.\""
      }
    ],
    "whosaid": [
      {
        "quote": "\"It’s basically Succession meets Oppenheimer, except set inside a haunted Build-A-Bear workshop!\"",
        "roles": [
          "Desperate Pitching Screenwriter",
          "Studio Tax Accountant",
          "Boom Mic Operator",
          "Cinephile Film Critic"
        ],
        "answer": 0,
        "bio": "Has 14 spec scripts and $11 in his checking account."
      },
      {
        "quote": "\"We’re shelving the finished $90M movie for a tax write-off because it tested 2 points low in Burbank.\"",
        "roles": [
          "Studio Conglomerate CEO",
          "Oscar-Winning Director",
          "Costume Designer",
          "Theater Projectionist"
        ],
        "answer": 0,
        "bio": "Literally erased an entire movie to save Q4 taxes."
      },
      {
        "quote": "\"My client refuses to enter Frame Left unless his organic espresso machine is in his contract rider.\"",
        "roles": [
          "Beverly Hills Talent Agent",
          "Stunt Coordinator",
          "Script Supervisor",
          "Grip & Electric Lead"
        ],
        "answer": 0,
        "bio": "Takes 10% of everything including the espresso beans."
      },
      {
        "quote": "\"Let’s optimize synergistic four-quadrant IP velocity across our holistic transmedia ecosystem.\"",
        "roles": [
          "Actually Generated by an LLM",
          "Martin Scorsese",
          "Indie Documentary Filmmaker",
          "Location Scout"
        ],
        "answer": 0,
        "bio": "Hollywood’s new favorite screenwriter."
      }
    ],
    "jeopardy": [
      {
        "name": "HOLLYWOOD MATH",
        "clues": [
          {
            "val": 200,
            "clue": "Creative studio accounting where a movie grosses $400M and somehow still reports zero net profit.",
            "choices": [
              "What is Hollywood Accounting?",
              "What is Box Office Gross?",
              "What is Scale Pay?",
              "What is Residual?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "The studio slang for the awkward pause when an agent pretends to love your script.",
            "choices": [
              "What is \"Pass with Praise\"?",
              "What is a Greenlight?",
              "What is Final Cut?",
              "What is Wrap?"
            ],
            "answer": 0,
            "dailyDouble": true
          },
          {
            "val": 600,
            "clue": "A film designed to appeal simultaneously to men, women, kids, and seniors.",
            "choices": [
              "What is Four-Quadrant?",
              "What is Indie Arthouse?",
              "What is Noir?",
              "What is Direct-to-DVD?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "ON-SET CHAOS",
        "clues": [
          {
            "val": 200,
            "clue": "The list of absurd dressing-room snacks and demands attached to a star’s contract.",
            "choices": [
              "What is a Rider?",
              "What is a Call Sheet?",
              "What is a Logline?",
              "What is a Treatment?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "Expensive last-minute filming done months later because test audiences were confused.",
            "choices": [
              "What are Reshoots?",
              "What is Table Read?",
              "What is ADR?",
              "What is Foley?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "Everyone listed above the horizontal line on a film budget—stars, director, producers.",
            "choices": [
              "What is Above-the-Line?",
              "What is Below-the-Line?",
              "What is Post-Prod?",
              "What is Craft Services?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "STREAMING WARS",
        "clues": [
          {
            "val": 200,
            "clue": "One-sentence summary used to sell an entire movie or TV series in 10 seconds.",
            "choices": [
              "What is a Logline?",
              "What is a Monologue?",
              "What is a Credits Roll?",
              "What is a Trailer?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "Bundling a writer, director, and star together before selling a project to a studio.",
            "choices": [
              "What is Packaging?",
              "What is Syndication?",
              "What is Dubbing?",
              "What is Casting?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "The legendary contractual power allowing a director to release their version without studio edits.",
            "choices": [
              "What is Final Cut?",
              "What is First Look?",
              "What is Scale?",
              "What is Day-and-Date?"
            ],
            "answer": 0
          }
        ]
      }
    ],
    "odd": [
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real Entertainment industry terms. Spot the fake:",
        "items": [
          {
            "text": "Four-Quadrant Tentpole",
            "isOdd": false,
            "reason": "Real: Big-budget movie targeting all demographics."
          },
          {
            "text": "Development Hell",
            "isOdd": false,
            "reason": "Real: Script trapped in rewrites for a decade."
          },
          {
            "text": "Above-the-Line Talent",
            "isOdd": false,
            "reason": "Real: Stars, directors, and producers."
          },
          {
            "text": "Subtextual Popcorn Framing",
            "isOdd": true,
            "reason": "FAKE: Totally made up."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are classic Hollywood executive traps. Spot the sane habit:",
        "items": [
          {
            "text": "Letting the showrunner finish writing Season 1 before filming starts",
            "isOdd": true,
            "reason": "HEALTHY BOUNDARY: Finished scripts save millions!"
          },
          {
            "text": "Ordering 14 contradictory rewrites from 6 different writers",
            "isOdd": false,
            "reason": "Hollywood trap: Franken-script disaster."
          },
          {
            "text": "Taking urgent agent calls during your kid’s piano recital",
            "isOdd": false,
            "reason": "Hollywood trap: 24/7 packaging panic."
          },
          {
            "text": "Greenlighting a $150M movie without a third act",
            "isOdd": false,
            "reason": "Hollywood trap: \"We’ll fix it in post.\""
          }
        ]
      },
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real film/TV production terms. Spot the impostor:",
        "items": [
          {
            "text": "Martini Shot",
            "isOdd": false,
            "reason": "Real: The very last camera setup of the day."
          },
          {
            "text": "Completion Bond",
            "isOdd": false,
            "reason": "Real: A guarantee intended to protect financiers if production cannot be completed as agreed."
          },
          {
            "text": "Overall Deal",
            "isOdd": false,
            "reason": "Real: Exclusive multi-year creator contract."
          },
          {
            "text": "Velvet Teleprompter Synergy",
            "isOdd": true,
            "reason": "FAKE: Pure nonsense."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are unsustainable showbiz habits. Spot the healthy choice:",
        "items": [
          {
            "text": "Enforcing a 12-hour crew turnaround so nobody drives home exhausted",
            "isOdd": true,
            "reason": "HEALTHY BOUNDARY: Crew safety first!"
          },
          {
            "text": "Sending studio notes at 2 AM during principal photography",
            "isOdd": false,
            "reason": "Habit: Nocturnal executive meddling."
          },
          {
            "text": "Canceling a hit show on a cliffhanger to save $2M",
            "isOdd": false,
            "reason": "Habit: Algorithmic shortsightedness."
          },
          {
            "text": "Caving to a star’s demand to rewrite their co-star’s lines",
            "isOdd": false,
            "reason": "Habit: Ego appeasement."
          }
        ]
      }
    ],
    "gauntlet": [
      {
        "title": "The A-List Location Ultimatum",
        "speaker": "SUPER-AGENT ARI",
        "bg": "#FEF3C7",
        "speech": "My star loves your thriller, but he refuses to shoot in rainy Vancouver—move production to Paris or we walk!",
        "hotspotA": {
          "x": 64,
          "y": 34,
          "label": "TAX REBATE SHEET",
          "scanText": "EVIDENCE: The production model compares a full move with a short Paris unit and the existing stage plan. Travel and scheduling still cost money."
        },
        "hotspotB": {
          "x": 26,
          "y": 64,
          "label": "PRODUCER CREDIT",
          "scanText": "CONTEXT: The agent also wants a producer credit. Agreeing a title requires a separate discussion of duties and terms."
        },
        "left": {
          "label": "Move entire shoot to Paris",
          "preview": "Blow the budget and pray box office covers it.",
          "effects": {
            "g1": 20,
            "g2": 20,
            "g3": -30,
            "g4": 15
          },
          "outcome": "Greenlit! Until Finance audits the croissant catering bills.",
          "bot": "The star is happy. The contingency is fictional."
        },
        "right": {
          "label": "Recast with an unknown",
          "preview": "\"Tell him thanks for reading—we’re going indie!\"",
          "effects": {
            "g1": -20,
            "g2": -25,
            "g3": 20,
            "g4": -15
          },
          "outcome": "International distributors pull pre-sales without a marquee name.",
          "bot": "Creative freedom has arrived without its financing."
        },
        "power": {
          "label": "Cost a short Paris unit and retain the main shoot",
          "preview": "Offer limited exteriors with a separately negotiated credit and a checked production plan.",
          "effects": {
            "g1": 10,
            "g2": 8,
            "g3": -8,
            "g4": 8
          },
          "outcome": "The star gets a credible Paris option. Finance gets a cap. The schedule needs careful handling.",
          "bot": "Paris is now three days long, which improves its affordability."
        }
      },
      {
        "title": "Burbank Test Screening Panic",
        "speaker": "STUDIO MARKETING",
        "bg": "#FCE7F3",
        "speech": "Focus group says the villain is too subtle! Studio wants $12M in reshoots to add a giant sky-beam!",
        "hotspotA": {
          "x": 50,
          "y": 34,
          "label": "AUDIENCE SCORES",
          "scanText": "TRANSLATION: Women 25–44 rated the original ending 92%—only 4 guys in the back wanted a sky-beam."
        },
        "hotspotB": {
          "x": 74,
          "y": 62,
          "label": "EDIT BAY CUT",
          "scanText": "EVIDENCE: The post team can test a shorter cut within the current schedule. This uses editing time but avoids an immediate reshoot commitment."
        },
        "left": {
          "label": "Shoot the CGI sky-beam",
          "preview": "Burn $12M to add generic explosions to Act 3.",
          "effects": {
            "g1": 15,
            "g2": -15,
            "g3": -25,
            "g4": -10
          },
          "outcome": "Critics roast the tacked-on ending as \"studio committee mush.\"",
          "bot": "Twelve million dollars to make the ending less distinctive."
        },
        "right": {
          "label": "Test a tighter cut before reshooting",
          "preview": "Use the current post schedule to examine the pacing complaint.",
          "effects": {
            "g1": -5,
            "g2": -5,
            "g3": 10,
            "g4": 5
          },
          "outcome": "The reshoot decision waits for another cut. The director has notes on the notes.",
          "bot": "The edit bay has become the cheapest available argument."
        },
        "power": {
          "label": "Compare audience segments and test the revised cut",
          "preview": "Show which viewers objected, then evaluate a shorter edit within the existing post plan.",
          "effects": {
            "g1": 10,
            "g2": 5,
            "g3": 12,
            "g4": -5
          },
          "outcome": "The evidence supports a smaller intervention. Nobody has to promise a standing ovation.",
          "bot": "The sky-beam remains safely inside the PowerPoint."
        }
      },
      {
        "title": "Upfronts Slate Presentation",
        "speaker": "NETWORK CHAIRMAN",
        "bg": "#F3E8FF",
        "isReview": true,
        "speech": "Upfronts week! Advertisers want hits and Finance wants discipline. Present your Q4 slate strategy!",
        "hotspotA": {
          "x": 48,
          "y": 34,
          "label": "SLATE BALANCE",
          "scanText": "TRANSLATION: Pairing one safe IP anchor with one low-budget breakout original wins the room."
        },
        "hotspotB": {
          "x": 25,
          "y": 62,
          "label": "TALENT LOYALTY",
          "scanText": "INTEL: Three A-list creators just signed first-look deals with your division."
        },
        "left": {
          "label": "Pitch 100% sequels & reboots",
          "preview": "\"Nothing original—just Part 7 of every old franchise!\"",
          "effects": {
            "g1": 20,
            "g2": -15,
            "g3": 10,
            "g4": -15
          },
          "outcome": "Safe numbers, zero cultural buzz.",
          "bot": "The slate is familiar. So is the fatigue."
        },
        "right": {
          "label": "Back one ambitious original within a cap",
          "preview": "Concentrate on a differentiated project while limiting the maximum exposure.",
          "effects": {
            "g1": -8,
            "g2": 12,
            "g3": -12,
            "g4": 12
          },
          "outcome": "The slate has a clear creative bet. It also depends heavily on one project.",
          "bot": "The risk is deliberate. Finance has underlined both words."
        },
        "power": {
          "label": "Balance an anchor title with capped originals",
          "preview": "Use a familiar title to support a small set of tightly budgeted original projects.",
          "effects": {
            "g1": 12,
            "g2": 10,
            "g3": 8,
            "g4": 10
          },
          "outcome": "The slate has several ways to work and several ways to disappoint. Finance can see the limits.",
          "bot": "A portfolio has replaced a very expensive hunch."
        }
      }
    ]
  },
  "sales": {
    "id": "sales",
    "name": "Sales",
    "shortName": "Sales",
    "icon": "🔔",
    "role": "Enterprise Account Executive",
    "accent": "#EF4444",
    "gauges": [
      {
        "key": "g1",
        "label": "QUOTA",
        "icon": "🎯",
        "color": "#10B981"
      },
      {
        "key": "g2",
        "label": "PIPELINE",
        "icon": "🚰",
        "color": "#06B6D4"
      },
      {
        "key": "g3",
        "label": "REVOPS TRUST",
        "icon": "🧮",
        "color": "#F59E0B"
      },
      {
        "key": "g4",
        "label": "COMMISSION",
        "icon": "💸",
        "color": "#EF4444"
      }
    ],
    "decoder": [
      {
        "sender": "Enterprise_Prospect • Re: $240k Annual Contract",
        "quote": "\"We love the platform—just circling back internally with Legal and Procurement, definitely closing by Q3!\"",
        "options": [
          "We are ghosting you until November and buying from your cheaper competitor.",
          "The signed contract and wire transfer will arrive in your inbox within ten minutes.",
          "We want to double the seat count and prepay for three years upfront.",
          "Our CEO already approved the deal without needing Legal review."
        ],
        "answer": 0,
        "note": "If you haven’t met Procurement by week 8, the deal is imaginary."
      },
      {
        "sender": "VP_Sales • End-of-Quarter Forecast Call",
        "quote": "\"Why is this $400k deal still sitting in ‘Commit’ if the economic buyer hasn’t logged into the trial?\"",
        "options": [
          "Stop padding your CRM pipeline with wishful thinking before the CRO sees it.",
          "Congratulations on hitting 150% of your quarterly quota ahead of schedule.",
          "Feel free to push all your deals into next year with zero penalty.",
          "We are lowering everyone’s quota by 30% out of generosity."
        ],
        "answer": 0,
        "note": "\"Happy ears\" in CRM forecasting always ends in tears."
      },
      {
        "sender": "SDR_Hunter • Cold Outbound Sequence Step 7",
        "quote": "\"Bumping this to the top of your inbox! Did a bear eat your keyboard or are you ready to 10x ROI?\"",
        "options": [
          "I am desperate to hit my daily activity metric before my manager audits Outreach.",
          "We already have an established warm relationship with your executive team.",
          "Your company explicitly requested a follow-up email every 12 hours.",
          "This message was personalized after reading your annual report."
        ],
        "answer": 0,
        "note": "Step 7 of an automated cadence rarely sparks joy."
      },
      {
        "sender": "Deal_Desk_RevOps • Re: 65% Discount Request",
        "quote": "\"We can only approve a 65% non-standard discount if you get multi-year upfront payment and a case study.\"",
        "options": [
          "Stop giving away the whole product for free just to hit your accelerator tier.",
          "You can discount the software by 90% and still earn full commission.",
          "Procurement doesn’t care about margins—give them whatever they want.",
          "Your commission check is getting doubled regardless of contract terms."
        ],
        "answer": 0,
        "note": "Deal Desk exists solely to protect gross margin from desperate AEs."
      }
    ],
    "salad": [
      {
        "prompt": "Pitch an enterprise renewal to a skeptical CFO:",
        "starters": [
          "Our platform",
          "This partnership",
          "Your team"
        ],
        "verbs": [
          "accelerates",
          "de-risks",
          "multiplies"
        ],
        "objects": [
          "time-to-value ROI",
          "consolidated tech-stack spend",
          "mission-critical workflow velocity"
        ],
        "closers": [
          "with a 4-month payback.",
          "ahead of Q4 budget lock.",
          "backed by 99.99% SLA."
        ],
        "translation": "SYN-C: \"Please sign before Friday so I hit President’s Club.\""
      },
      {
        "prompt": "Defend your shaky pipeline on Monday Forecast Call:",
        "starters": [
          "The champion",
          "Procurement",
          "This opportunity"
        ],
        "verbs": [
          "is socializing",
          "is redlining",
          "is validating"
        ],
        "objects": [
          "the mutual action plan",
          "executive business case",
          "security infosec sign-off"
        ],
        "closers": [
          "for Friday close.",
          "with CFO sponsorship.",
          "in late-stage commit."
        ],
        "translation": "SYN-C: \"I sent them a DocuSign link and am praying.\""
      },
      {
        "prompt": "Send a cold outbound opener to a Fortune 500 VP:",
        "starters": [
          "We help teams",
          "Leading teams",
          "Your teams can"
        ],
        "verbs": [
          "eliminate",
          "streamline",
          "supercharge"
        ],
        "objects": [
          "manual pipeline leakage",
          "siloed revenue friction",
          "outbound conversion drag"
        ],
        "closers": [
          "in 30 days flat.",
          "without adding headcount.",
          "worth a quick 12-min peek?"
        ],
        "translation": "SYN-C: \"Please reply so my SDR manager stops yelling at me.\""
      }
    ],
    "whosaid": [
      {
        "quote": "\"I put a $1.2M deal in ‘90% Commit’ because the prospect liked my LinkedIn post about cold plunges!\"",
        "roles": [
          "Optimistic Mid-Market AE",
          "Strict RevOps Director",
          "Procurement Negotiator",
          "Enterprise CISO"
        ],
        "answer": 0,
        "bio": "Suffers from terminal \"happy ears\" every third month of the quarter."
      },
      {
        "quote": "\"Nobody gets their commission accelerator until every single Salesforce field is 100% populated!\"",
        "roles": [
          "RevOps & Deal Desk Lead",
          "Top-Billing Enterprise AE",
          "Outbound SDR",
          "Customer Success Rep"
        ],
        "answer": 0,
        "bio": "Monitors CRM hygiene with night-vision goggles."
      },
      {
        "quote": "\"We’re going to stall redlines until December 31st at 4 PM so you panic and give us 50% off.\"",
        "roles": [
          "Enterprise Procurement Buyer",
          "Inbound Sales Rep",
          "Sales Enablement Coach",
          "Solutions Engineer"
        ],
        "answer": 0,
        "bio": "Plays quarter-end clock management like an NFL coach."
      },
      {
        "quote": "\"Let’s synergize hyper-personalized omnichannel touchpoints to unlock frictionless pipeline velocity.\"",
        "roles": [
          "Actually Generated by an LLM",
          "Glengarry Glen Ross",
          "Grumpy IT Security Reviewer",
          "Field Marketing Rep"
        ],
        "answer": 0,
        "bio": "Zero humans were involved in sending this sequence."
      }
    ],
    "jeopardy": [
      {
        "name": "QUOTA SURVIVAL",
        "clues": [
          {
            "val": 200,
            "clue": "The exotic beach vacation awarded to the top 10% of reps who crush annual quota.",
            "choices": [
              "What is President’s Club?",
              "What is Garden Leave?",
              "What is SteerCo?",
              "What is PIP?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "Hearing a prospect say \"Looks interesting\" and immediately forecasting a closed deal.",
            "choices": [
              "What are Happy Ears?",
              "What is Cold Calling?",
              "What is Churn?",
              "What is Upselling?"
            ],
            "answer": 0,
            "dailyDouble": true
          },
          {
            "val": 600,
            "clue": "The shared timeline agreed upon with the buyer mapping every step to signature.",
            "choices": [
              "What is a Mutual Action Plan?",
              "What is a Cold Cadence?",
              "What is a Burn Chart?",
              "What is a Term Sheet?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "CRM & REVOPS",
        "clues": [
          {
            "val": 200,
            "clue": "The six-letter sales qualification framework covering metrics, buyer authority, decision criteria, decision process, pain and a champion.",
            "choices": [
              "What is MEDDIC?",
              "What is MECE?",
              "What is EBITDA?",
              "What is FINRA?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "The internal team that rejects your 60% discount request at 4:45 PM on quarter-end.",
            "choices": [
              "What is Deal Desk?",
              "What is HR?",
              "What is Facilities?",
              "What is PR?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "Bonus commission rates that kick in once you surpass 100% of your quota.",
            "choices": [
              "What are Accelerators?",
              "What are Clawbacks?",
              "What are RSUs?",
              "What are Retainers?"
            ],
            "answer": 0
          }
        ]
      },
      {
        "name": "DEAL BLOCKERS",
        "clues": [
          {
            "val": 200,
            "clue": "The 300-question spreadsheet from the buyer’s security team that delays deals by 6 weeks.",
            "choices": [
              "What is InfoSec Review?",
              "What is a Demo?",
              "What is a Discovery Call?",
              "What is a Case Study?"
            ],
            "answer": 0
          },
          {
            "val": 400,
            "clue": "When a customer cancels 30 days after signing and Finance takes back your commission.",
            "choices": [
              "What is a Clawback?",
              "What is an Accelerator?",
              "What is a Spiff?",
              "What is a SPIF?"
            ],
            "answer": 0
          },
          {
            "val": 600,
            "clue": "The person who actually controls the budget—as opposed to the friendly intern who took your demo.",
            "choices": [
              "What is the Economic Buyer?",
              "What is the Gatekeeper?",
              "What is the End User?",
              "What is the Analyst?"
            ],
            "answer": 0
          }
        ]
      }
    ],
    "odd": [
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real B2B Sales terms. Spot the fake:",
        "items": [
          {
            "text": "MEDDIC Qualification",
            "isOdd": false,
            "reason": "Real: Enterprise sales qualification framework."
          },
          {
            "text": "Commission Clawback",
            "isOdd": false,
            "reason": "Real: Reclaiming payout if a customer churns early."
          },
          {
            "text": "Mutual Action Plan",
            "isOdd": false,
            "reason": "Real: Joint buyer-seller closing schedule."
          },
          {
            "text": "Quantum Cold-Call Funneling",
            "isOdd": true,
            "reason": "FAKE: Pure outbound gibberish."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are classic quarter-end sales traps. Spot the healthy discipline:",
        "items": [
          {
            "text": "Multi-threading with the CFO early instead of relying on one junior contact",
            "isOdd": true,
            "reason": "HEALTHY DISCIPLINE: Real enterprise deal control!"
          },
          {
            "text": "Slashing the price by 70% before the buyer even asks for a discount",
            "isOdd": false,
            "reason": "Sales trap: Margin suicide."
          },
          {
            "text": "Leaving dead 9-month-old deals in \"Commit\" to hide a dry pipeline",
            "isOdd": false,
            "reason": "Sales trap: Forecast inflation. The spreadsheet is optimistic on your behalf."
          },
          {
            "text": "Sending 14 \"Just checking in!!\" emails in 48 hours",
            "isOdd": false,
            "reason": "Sales trap: Instant spam block."
          }
        ]
      },
      {
        "mode": "FAKE BUZZWORD",
        "prompt": "Three are real Revenue / Sales terms. Spot the impostor:",
        "items": [
          {
            "text": "Multi-Threading",
            "isOdd": false,
            "reason": "Real: Building relationships with multiple stakeholders."
          },
          {
            "text": "Sandbagging",
            "isOdd": false,
            "reason": "Real: Hiding deals until next quarter for easier quota."
          },
          {
            "text": "Champion",
            "isOdd": false,
            "reason": "Real: Internal advocate selling on your behalf."
          },
          {
            "text": "Bespoke Quota Osmosis",
            "isOdd": true,
            "reason": "FAKE: Quotas never fill by osmosis."
          }
        ]
      },
      {
        "mode": "HEALTHY BOUNDARY",
        "prompt": "Three are toxic sales habits. Spot the smart habit:",
        "items": [
          {
            "text": "Trading a 15% discount for a 2-year commitment and public case study",
            "isOdd": true,
            "reason": "SMART HABIT: Give-get negotiation!"
          },
          {
            "text": "Promising custom engineering features that don’t exist on the roadmap",
            "isOdd": false,
            "reason": "Toxic habit: Guaranteed customer churn."
          },
          {
            "text": "Skipping Discovery to jump straight into a 60-minute feature dump",
            "isOdd": false,
            "reason": "Toxic habit: \"Show up and throw up.\""
          },
          {
            "text": "Ignoring Salesforce hygiene until 11 PM on the last day of Q4",
            "isOdd": false,
            "reason": "Toxic habit: RevOps nightmare."
          }
        ]
      }
    ],
    "gauntlet": [
      {
        "title": "Procurement’s 4:45 PM Ambush",
        "speaker": "BUYER PROCUREMENT",
        "bg": "#FEE2E2",
        "speech": "Quarter closes at 6. Give us 45% off now or we move signature into next quarter.",
        "hotspotA": {
          "x": 64,
          "y": 34,
          "label": "IMPL DEADLINE",
          "scanText": "TRANSLATION: Their own CFO mandated launching before Q1—they actually need to sign today too!"
        },
        "hotspotB": {
          "x": 26,
          "y": 64,
          "label": "GIVE-GET MATRIX",
          "scanText": "INTEL: Deal Desk pre-approved 20% off in exchange for a 2-year upfront contract."
        },
        "left": {
          "label": "Cave & give 45% off",
          "preview": "Slash the price just to ring the quarter-end bell!",
          "effects": {
            "g1": 20,
            "g2": 0,
            "g3": -30,
            "g4": -20
          },
          "outcome": "Deal closes, but Deal Desk slashes your commission rate in half.",
          "bot": "The revenue bell rang at the expense of the margin."
        },
        "right": {
          "label": "Hold the price and accept a possible delay",
          "preview": "Protect margin and tell your manager the deal may slip.",
          "effects": {
            "g1": -12,
            "g2": 5,
            "g3": 10,
            "g4": -8
          },
          "outcome": "Procurement keeps negotiating. Your forecast has to show that signature is not assured.",
          "bot": "The price is intact. The quarter is making a face."
        },
        "power": {
          "label": "Trade an approved discount for commitment",
          "preview": "Offer the pre-approved terms only with the corresponding contract and payment commitments.",
          "effects": {
            "g1": 15,
            "g2": 5,
            "g3": 12,
            "g4": 8
          },
          "outcome": "The buyer has a concrete trade to accept. Legal still needs the final version.",
          "bot": "A concession has acquired a corresponding benefit."
        }
      },
      {
        "title": "The \"Phantom Champion\" Deal",
        "speaker": "SOLUTIONS ENG",
        "bg": "#E0F2FE",
        "speech": "Our champion loves the demo, but we haven’t spoken to the CFO who actually signs $300k checks!",
        "hotspotA": {
          "x": 50,
          "y": 34,
          "label": "ORG CHART",
          "scanText": "TRANSLATION: Without CFO buy-in, this deal will stall in Legal for 4 months."
        },
        "hotspotB": {
          "x": 74,
          "y": 62,
          "label": "ROI ONE-PAGER",
          "scanText": "EVIDENCE: A jointly prepared payback case gives the champion a reason to involve the CFO. An introduction is still required."
        },
        "left": {
          "label": "Put it in 90% Commit anyway",
          "preview": "\"Our champion promised he’ll handle the CFO!\"",
          "effects": {
            "g1": -15,
            "g2": -20,
            "g3": -15,
            "g4": 0
          },
          "outcome": "CFO rejects the unvetted spend on Friday afternoon.",
          "bot": "The CRM has voted. The buyer has not."
        },
        "right": {
          "label": "Ask the champion for a joint budget-owner call",
          "preview": "Explain why the buyer needs to be involved and request the introduction.",
          "effects": {
            "g1": -5,
            "g2": 10,
            "g3": 8,
            "g4": -3
          },
          "outcome": "The champion is still involved. The deal moves to a more useful conversation, on a less convenient date.",
          "bot": "A friendly contact is now helping find an authorised one."
        },
        "power": {
          "label": "Build the business case with the champion",
          "preview": "Check the payback assumptions and request a joint meeting with the budget owner.",
          "effects": {
            "g1": 8,
            "g2": 12,
            "g3": 10,
            "g4": -5
          },
          "outcome": "The CFO gets a case worth examining. Approval remains the CFO’s decision.",
          "bot": "The spreadsheet now has a buyer-shaped audience."
        }
      },
      {
        "title": "President’s Club Final Forecast",
        "speaker": "CHIEF REVENUE OFFICER",
        "bg": "#FEF3C7",
        "isReview": true,
        "speech": "Final Q4 forecast call! You’re at 108% quota. How do you close out the year?",
        "hotspotA": {
          "x": 48,
          "y": 34,
          "label": "CLUB LEADERBOARD",
          "scanText": "TRANSLATION: Clean CRM hygiene + high-margin multi-year renewals lock in President’s Club."
        },
        "hotspotB": {
          "x": 25,
          "y": 62,
          "label": "NEXT-Q PIPELINE",
          "scanText": "INTEL: Sandbagging everything hurts your annual accelerator tier."
        },
        "left": {
          "label": "Sandbag all Q4 deals for Q1",
          "preview": "Hide three ready contracts until January.",
          "effects": {
            "g1": -15,
            "g2": 20,
            "g3": -20,
            "g4": -15
          },
          "outcome": "RevOps catches the hidden DocuSigns and docks your Club eligibility.",
          "bot": "The quarter changed. The audit trail did not."
        },
        "right": {
          "label": "Report a smaller verified close forecast",
          "preview": "Remove the uncertain whale and show which buyer actions remain.",
          "effects": {
            "g1": -10,
            "g2": 8,
            "g3": 15,
            "g4": -5
          },
          "outcome": "The headline shrinks. Forecast accuracy improves. Nobody orders confetti for this part.",
          "bot": "The number is less impressive and more likely to exist."
        },
        "power": {
          "label": "Close verified expansions and log next quarter honestly",
          "preview": "Use signed or buyer-confirmed milestones, protect margin and keep the next-quarter pipeline visible.",
          "effects": {
            "g1": 15,
            "g2": 12,
            "g3": 15,
            "g4": 15
          },
          "outcome": "The review has a defensible forecast and real next steps. Club eligibility can wait for the actual results.",
          "bot": "The bell rings only after the signature. A radical sequencing choice."
        }
      }
    ]
  }
};
