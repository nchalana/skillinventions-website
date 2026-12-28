// The nine Agentic AI solutions. Each one feeds the homepage finder, its own page, and the menus.
// pains: [what the visitor recognises, the agent that answers it, what that agent does]
// more: other work agents can do. run: [trigger, [who, step] x4]. measure: what to track.
// fact: [figure, text, source, link]. Published industry figures, never our own results. Sources read 2026-12-28.
const detail = {
  "sales": {
    "more": [
      "Score and rank leads by fit and urgency",
      "Clean and complete customer records",
      "Prepare the brief before each meeting",
      "Summarize the call and list the next steps",
      "Watch accounts for signs that they are ready to buy"
    ],
    "run": [
      "A new inquiry arrives",
      [
        [
          "Agent",
          "Checks the company, the need, and the fit against your rules"
        ],
        [
          "Agent",
          "Drafts a reply and proposes meeting times"
        ],
        [
          "Person",
          "Reviews the reply and sends it"
        ],
        [
          "Agent",
          "Books the meeting, updates the CRM, and prepares the brief"
        ]
      ]
    ],
    "measure": [
      "Time to first reply",
      "Lead to meeting rate",
      "Selling time per person",
      "CRM records complete"
    ],
    "fact": [
      "89%",
      "of 100 sales leaders already using Agentic AI reported a positive effect on sales growth.",
      "Oliver Wyman and proSapient, 2026",
      "https://www.oliverwyman.com/en/insights/2026/agentic-ai-drives-sales-growth-productivity/"
    ]
  },
  "business-development": {
    "more": [
      "Monitor tender portals, news, and company filings",
      "Score each opportunity against your strengths",
      "Map the likely decision makers",
      "Build a compliance checklist for every bid",
      "Keep a library of approved answers up to date"
    ],
    "run": [
      "A tender is published",
      [
        [
          "Agent",
          "Reads the documents and lists every requirement"
        ],
        [
          "Agent",
          "Scores the fit and points out the gaps"
        ],
        [
          "Person",
          "Decides go or no-go"
        ],
        [
          "Agent",
          "Drafts answers from approved content and tracks what is missing"
        ]
      ]
    ],
    "measure": [
      "Hours per bid",
      "Bids answered on time",
      "Win rate",
      "Qualified opportunities per month"
    ],
    "fact": [
      "33 hours",
      "is the average time to complete one request for proposal, in a survey of 1,533 response professionals.",
      "Loopio, 2026 RFP Trends and Benchmarks Report",
      "https://www.businesswire.com/news/home/20260311267176/en/"
    ]
  },
  "marketing": {
    "more": [
      "Turn research and customer signals into campaign ideas",
      "Test concepts before money is spent",
      "Check content against brand and legal rules",
      "Adjust bids and budgets within your limits",
      "Prepare sales material from approved content"
    ],
    "run": [
      "A campaign brief is approved",
      [
        [
          "Agent",
          "Drafts the copy, versions, and audience groups"
        ],
        [
          "Agent",
          "Checks every version against brand and legal rules"
        ],
        [
          "Person",
          "Edits and approves what goes out"
        ],
        [
          "Agent",
          "Schedules it, watches the results, and suggests changes"
        ]
      ]
    ],
    "measure": [
      "Days from brief to launch",
      "Cost per qualified lead",
      "Versions per campaign",
      "Share of work redone"
    ],
    "fact": [
      "Up to two-thirds",
      "of current marketing activities could be powered by Agentic AI, by one estimate.",
      "McKinsey, Reinventing marketing workflows with agentic AI",
      "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/reinventing-marketing-workflows-with-agentic-ai"
    ]
  },
  "operations": {
    "more": [
      "Sort and route incoming requests",
      "Compare records across systems and correct mismatches",
      "Forecast workload and suggest staffing",
      "Follow up with suppliers and partners on open items",
      "Record each step for audit and review"
    ],
    "run": [
      "An order is running late",
      [
        [
          "Agent",
          "Spots the delay and finds where the order is stuck"
        ],
        [
          "Agent",
          "Checks stock, carriers, and customer commitments"
        ],
        [
          "Person",
          "Chooses between the options the agent prepared"
        ],
        [
          "Agent",
          "Updates the systems, informs the customer, and tracks the order to delivery"
        ]
      ]
    ],
    "measure": [
      "Cycle time",
      "Share handled without rework",
      "Items past due",
      "Cost per transaction"
    ],
    "fact": [
      "Nearly 3 in 4",
      "of the companies that gain most from AI say they fundamentally redesign their workflows. About 1 in 4 of the others do.",
      "McKinsey, The state of AI in 2026, 1,719 respondents",
      "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai"
    ]
  },
  "technology-support": {
    "more": [
      "Reset access and set up new starters",
      "Sort alerts and remove the duplicates",
      "Run approved fixes from your runbooks",
      "Draft the incident timeline and review",
      "Track software licenses and device requests"
    ],
    "run": [
      "A service slows down",
      [
        [
          "Agent",
          "Groups the alerts and opens one incident"
        ],
        [
          "Agent",
          "Compares recent changes and logs, and suggests a cause"
        ],
        [
          "Person",
          "Approves the fix"
        ],
        [
          "Agent",
          "Runs the fix, confirms recovery, and drafts the review"
        ]
      ]
    ],
    "measure": [
      "Time to resolve",
      "Tickets solved at first contact",
      "Repeat incidents",
      "Cost per ticket"
    ],
    "fact": [
      "Half",
      "of 256 IT service professionals said their organization plans to move from assistive to Agentic AI within 12 months.",
      "ITSM.tools, State of Agentic AI in ITSM 2026",
      "https://itsm.tools/state-of-agentic-ai-in-itsm-2026/"
    ]
  },
  "finance": {
    "more": [
      "Spot duplicate and unusual invoices",
      "Compare invoices with contract terms",
      "Answer supplier questions about payment status",
      "Prepare accruals and reconciliations for review",
      "Forecast cash from open payables and receivables"
    ],
    "run": [
      "A supplier invoice arrives",
      [
        [
          "Agent",
          "Reads it and matches it to the order and receipt"
        ],
        [
          "Agent",
          "Finds a difference and asks the supplier about it"
        ],
        [
          "Person",
          "Approves the payment"
        ],
        [
          "Agent",
          "Posts it, schedules the payment, and files the record"
        ]
      ]
    ],
    "measure": [
      "Cost per invoice",
      "Days to process",
      "Exception rate",
      "Days sales outstanding"
    ],
    "fact": [
      "8.2 days",
      "is the average time to process an invoice. The best teams take 2.9 days.",
      "Ardent Partners, The State of ePayables 2025, as cited by Tipalti",
      "https://tipalti.com/blog/ap-automation-roi-benchmark/"
    ]
  },
  "hr-talent-acquisition": {
    "more": [
      "Write and improve job descriptions",
      "Schedule interviews across calendars",
      "Keep candidates informed at every stage",
      "Re-engage strong candidates from earlier searches",
      "Build learning plans for each role"
    ],
    "run": [
      "A role is approved",
      [
        [
          "Agent",
          "Drafts the job description and searches your talent pool"
        ],
        [
          "Agent",
          "Builds a shortlist with the reason for each match"
        ],
        [
          "Person",
          "Chooses who to interview, and who to hire"
        ],
        [
          "Agent",
          "Schedules interviews, collects documents, and prepares day one"
        ]
      ]
    ],
    "measure": [
      "Time to shortlist",
      "Time to hire",
      "Candidate response time",
      "HR questions solved at first contact"
    ],
    "fact": [
      "27%",
      "of organizations use AI in talent acquisition, more than in any other part of HR. The survey covered 1,908 HR professionals.",
      "SHRM, The State of AI in HR 2026",
      "https://www.shrm.org/in/topics-tools/news/ai-hr-2026-from-hype-to-measured-human-centered-impact"
    ]
  },
  "vendor-management": {
    "more": [
      "Rate each vendor by risk, using your criteria",
      "Watch for news and changes that affect a vendor",
      "Compare invoices and delivery with the contract",
      "Prepare the pack for each business review",
      "Close out access and documents when a vendor leaves"
    ],
    "run": [
      "A new vendor is requested",
      [
        [
          "Agent",
          "Collects registrations, insurance, and bank forms"
        ],
        [
          "Agent",
          "Checks each document and lists what is missing"
        ],
        [
          "Person",
          "Reviews the risk rating and approves the vendor"
        ],
        [
          "Agent",
          "Sets up the record and tracks every expiry date"
        ]
      ]
    ],
    "measure": [
      "Days to onboard",
      "Vendors with current documents",
      "Contracts reviewed on time",
      "Vendor issues still open"
    ],
    "fact": [
      "63%",
      "of vendor risk programs at financial institutions run on just one or two dedicated employees.",
      "Ncontracts, State of Third-Party Risk Management 2026",
      "https://www.ncontracts.com/hubfs/ALL%20Content/Reports/Ncontract_-_state_of_third_party_risk_management_2026.pdf"
    ]
  },
  "procurement": {
    "more": [
      "Draft requests for quotes and proposals",
      "Find and prequalify suppliers",
      "Prepare the fact base for each negotiation",
      "Check invoices against agreed prices",
      "Track savings after the contract is signed"
    ],
    "run": [
      "A team asks to buy something",
      [
        [
          "Agent",
          "Clarifies the need and checks budget, policy, and contracts"
        ],
        [
          "Agent",
          "Requests quotes and compares them side by side"
        ],
        [
          "Person",
          "Selects the supplier and approves the spend"
        ],
        [
          "Agent",
          "Creates the order and checks the delivery and invoice against it"
        ]
      ]
    ],
    "measure": [
      "Request to order time",
      "Spend under contract",
      "Savings delivered",
      "Purchases outside policy"
    ],
    "fact": [
      "Less than 20%",
      "of the data available to them is what procurement teams use today, by one estimate.",
      "McKinsey, Redefining procurement performance in the era of agentic AI",
      "https://www.mckinsey.com/capabilities/operations/our-insights/redefining-procurement-performance-in-the-era-of-agentic-ai"
    ]
  }
};
export const solutions = [
  { slug: 'sales', name: 'Sales', icon: 'M8 40L22 26L31 34L48 14M36 14H48V26',
    title: 'More selling hours in every week', lead: 'Sellers lose their week to research, data entry, and follow-up notes. Agents take those on, and the calendar fills with customers.',
    pains: [['Leads wait too long for a reply', 'Lead response agent', 'Reads each inquiry, qualifies it against your rules, and drafts a reply for approval.'], ['The CRM is always out of date', 'CRM agent', 'Logs calls, emails, and next steps after every conversation.'], ['Quotes and proposals take days', 'Proposal agent', 'Builds a first draft from your price book, past proposals, and the customer record.'], ['Forecasts depend on guesswork', 'Pipeline agent', 'Checks every deal for missing steps and stalled activity, and flags the ones at risk.']],
    people: ['Relationships and negotiation', 'Pricing and discount approval', 'Final word on every proposal'], systems: 'CRM, email, calendar, price book, and document storage' },
  { slug: 'business-development', name: 'Business development', icon: 'M28 8A20 20 0 1 0 28 48A20 20 0 1 0 28 8M28 18A10 10 0 1 0 28 38A10 10 0 1 0 28 18M28 28L46 10',
    title: 'Be early to the deals that suit you', lead: 'Agents read the tenders, filings, and news nobody has time for, and bring back a short list worth chasing.',
    pains: [['We hear about opportunities too late', 'Market watch agent', 'Follows the sources you choose and brings you the opportunities that fit.'], ['Research takes too much time', 'Account research agent', 'Prepares a brief on each target: what they do, who decides, and why now.'], ['Bids and tenders drain the team', 'Bid agent', 'Breaks down the requirements, drafts answers, and tracks what is still missing.'], ['Outreach is hard to keep up', 'Outreach agent', 'Drafts personal messages, tracks replies, and reminds the owner to follow up.']],
    people: ['Which markets to pursue', 'Partnership terms', 'Go or no-go on each bid'], systems: 'CRM, tender portals, email, and research sources' },
  { slug: 'marketing', name: 'Marketing', icon: 'M8 22V34H16L38 46V10L16 22ZM44 20Q50 28 44 36M16 34L20 48H27L23 38',
    title: 'Spend the time on the idea, not the versions', lead: 'One campaign can need forty variations. Agents draft, check, and schedule them while your team works on what the campaign says.',
    pains: [['Content takes too long to produce', 'Content agent', 'Drafts pages, posts, and emails in your voice, ready for an editor.'], ['Campaigns are slow to launch', 'Campaign agent', 'Sets up audiences, versions, and schedules from one approved brief.'], ['We cannot tell what is working', 'Performance agent', 'Reads results across channels and explains what changed and why.'], ['Every market needs its own version', 'Localization agent', 'Adapts approved content by language, region, and channel.']],
    people: ['Brand and creative direction', 'Budget', 'Approval before anything is published'], systems: 'Marketing automation, website, social channels, and analytics' },
  { slug: 'operations', name: 'Operations', icon: 'M28 19A9 9 0 1 0 28 37A9 9 0 1 0 28 19M28 7V14M28 42V49M7 28H14M42 28H49M13 13L18 18M38 38L43 43M43 13L38 18M18 38L13 43',
    title: 'Nothing left in limbo between teams', lead: 'Delays hide in the handovers. Agents watch every item in transit, push it forward, and speak up while there is still time to fix it.',
    pains: [['Work gets stuck between teams', 'Workflow agent', 'Tracks every item, moves it to the next step, and chases what is late.'], ['Too much manual data entry', 'Data entry agent', 'Reads forms, emails, and files, and enters the data in your systems.'], ['Problems surface too late', 'Exception agent', 'Watches for delays and unusual patterns, and alerts the owner early.'], ['Reports take days to assemble', 'Reporting agent', 'Gathers figures from each system and prepares the report on schedule.']],
    people: ['Priorities and service levels', 'Exceptions that need judgment', 'Changes to the process itself'], systems: 'ERP, workflow tools, spreadsheets, email, and databases' },
  { slug: 'technology-support', name: 'Technology support', icon: 'M10 32V26A18 18 0 0 1 46 26V32M10 28H16V40H10ZM40 28H46V40H40ZM43 40Q43 48 32 48',
    title: 'A password reset should not need an engineer', lead: 'Agents close the common tickets and gather the evidence on the hard ones, so engineers begin with a diagnosis.',
    pains: [['The service desk is overloaded', 'Service desk agent', 'Resolves common requests such as access and how-to questions, and routes the rest.'], ['Incidents take too long to diagnose', 'Incident agent', 'Collects logs, changes, and alerts, and suggests the likely cause.'], ['The same issues keep coming back', 'Problem agent', 'Groups related tickets and points to the fix that would remove them.'], ['Knowledge lives in people\'s heads', 'Knowledge agent', 'Turns resolved tickets into clear articles for review.']],
    people: ['Production changes', 'Major incidents', 'Access and security policy'], systems: 'Service desk, monitoring, identity, cloud platforms, and chat' },
  { slug: 'finance', name: 'Finance (AP/AR)', icon: 'M12 6H36L44 14V50H12ZM36 6V14H44M20 24H36M20 32H36M20 40H29',
    title: 'Shorten the distance from invoice to cash', lead: 'Agents match, query, and remind across payables and receivables. Finance signs off on the money, and closes the month with fewer loose ends.',
    pains: [['Invoices take too long to process', 'Invoice agent', 'Reads each invoice, codes it, and matches it to the order and receipt.'], ['Customers pay late', 'Collections agent', 'Sends the right reminder at the right time and logs every promise to pay.'], ['Exceptions pile up', 'Exception agent', 'Finds the mismatch, asks the supplier or buyer, and prepares the correction.'], ['Matching payments is manual', 'Cash application agent', 'Matches incoming payments to open invoices and flags what does not fit.']],
    people: ['Payment approval', 'Credit terms and write-offs', 'Accounting policy'], systems: 'ERP, accounting software, bank files, email, and supplier portals' },
  { slug: 'hr-talent-acquisition', name: 'HR and talent acquisition', icon: 'M22 10A8 8 0 1 0 22 26A8 8 0 1 0 22 10M8 48V42Q8 32 22 32Q36 32 36 42V48M42 16V30M35 23H49',
    title: 'Reach good candidates before they accept elsewhere', lead: 'Strong applicants do not wait two weeks for a reply. Agents search, schedule, and collect the paperwork, so recruiters can spend the day in conversations.',
    pains: [['Roles stay open too long', 'Sourcing agent', 'Reads the job order and builds a ranked shortlist, with a reason for each match.'], ['Too many resumes to review', 'Screening agent', 'Checks each resume for fit and consistency, and flags what needs a closer look.'], ['Paperwork slows down every hire', 'Onboarding agent', 'Collects documents and signatures, and reminds people about what is missing.'], ['HR answers the same questions all day', 'HR help agent', 'Answers policy and benefits questions from your own documents.']],
    people: ['Interviews and hiring decisions', 'Sensitive employee matters', 'Policy'], systems: 'Applicant tracking, HR system, email, and calendars', product: ['/staffingos', 'StaffingOS', 'Our own platform for staffing firms, with TalentOS, BenchOS, and TalentVMS.'] },
  { slug: 'vendor-management', name: 'Vendor management', icon: 'M8 24L18 14L28 20L38 14L48 24L30 42Q28 44 26 42ZM28 20L20 28Q24 32 28 28L36 36',
    title: 'Hear about the lapsed certificate before it lapses', lead: 'Agents collect the documents, watch the dates, and score the delivery. Your team walks into every vendor review already knowing the story.',
    pains: [['Onboarding a vendor takes weeks', 'Vendor onboarding agent', 'Collects the details and documents, checks them, and shows what is missing.'], ['Certificates and contracts expire unnoticed', 'Compliance agent', 'Tracks every expiry date and requests the renewal in time.'], ['Vendor performance is hard to see', 'Scorecard agent', 'Brings delivery, quality, and cost together for each vendor.'], ['Vendor questions fill the inbox', 'Vendor help agent', 'Answers status and payment questions, and passes on the rest.']],
    people: ['Which vendors to keep', 'Contract terms', 'Disputes'], systems: 'Vendor portal, contract storage, ERP, and email', product: ['/platform-intelligence#documents', 'Document verification', 'Checks registrations, licenses, and certificates against your own procedure.'] },
  { slug: 'procurement', name: 'Procurement', icon: 'M6 10H13L19 36H42L48 18H15M22 42A3 3 0 1 0 22 48A3 3 0 1 0 22 42M39 42A3 3 0 1 0 39 48A3 3 0 1 0 39 42',
    title: 'Let buyers negotiate, not process forms', lead: 'Agents handle intake, quotes, and policy checks. Buyers put their hours into price, terms, and choosing the right supplier.',
    pains: [['Requests take too long to approve', 'Intake agent', 'Guides the requester, checks the budget and policy, and routes the approval.'], ['Comparing quotes is slow', 'Sourcing agent', 'Requests quotes, lines them up side by side, and shows the differences.'], ['Spending happens outside policy', 'Policy agent', 'Flags off-contract purchases and suggests an approved option.'], ['We lack a clear view of spend', 'Spend agent', 'Sorts spending by category and supplier, and points to savings worth a look.']],
    people: ['Supplier selection', 'Negotiation', 'Approval above your limits'], systems: 'Procurement software, ERP, contracts, and supplier catalogs' },
].map(x => ({ ...x, ...detail[x.slug] }));
export const icon = d => `<svg viewBox="0 0 56 56" aria-hidden="true"><path d="${d}"/></svg>`;
