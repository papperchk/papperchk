/* Shared catalog & SEO data for papperchk 2027 e-commerce storefront */
window.PAPPERCHK_CONFIG = {
  brand: "papperchk",
  domain: "https://papperchk.com",
  email: "papperchk@gmail.com",
  phone: "+91 88795 43074",
  whatsapp: "918879543074",
  formEndpoint: "https://script.google.com/macros/s/AKfycbyp1xLte2jkwnIjncGn2_UIQe6SRKONTVIWXbuGyq4ERq_aJxf3_uJ8vkX3OF7GUeQP/exec",
  sheetUrl: "https://docs.google.com/spreadsheets/d/1QM_ILo2GhZ1JdMCMHQxbFkQZnk-ZxOF6ykNHbm9lM9g/edit?usp=sharing",
  mrp: 2000,
  price: 1800,
  currency: "INR",
  symbol: "₹",
  retailQuantities: [1, 2, 3, 4, 5, 10, 25, 50],
  commonSpecs: [
    { label: "Size", value: "A5 Size", detail: "148 × 210 mm · Portable desk & travel format" },
    { label: "Binding", value: "Hard Bound", detail: "Durable casebound cover · Smyth-sewn lay-flat opening" },
    { label: "Pages", value: "250 Pages", detail: "100 GSM acid-free ivory paper · Zero bleed-through" },
    { label: "Customisation", value: "Customisation Offered", detail: "Company logo, cover colour & custom pages available" }
  ]
};

window.PAPPERCHK_PRODUCTS = {
  universal: {
    id: "universal",
    slug: "universal-planner.html",
    name: "The Universal Planner",
    fullTitle: "The Universal Planner 2027",
    tag: "Company-wide teams · Daily Productivity · Corporate Gifting",
    tagline: "Small steps, big progress. One daily spread for every role.",
    mrp: 2000,
    price: 1800,
    discountText: "10% OFF · Save ₹200",
    coverTheme: "Original Sage & Cream",
    thumb: "images/planners/universal/front-cover.jpg",
    shortDesc: "One daily spread for every role: plan your Top 3 priorities, run structured meetings with clear action owners, carry tasks forward intentionally, and close every evening with a small win.",
    about: "The Universal Planner 2027 is engineered to replace scattered sticky notes, unstructured ruled notebooks, and forgotten calendar tabs with a calm, repeatable daily operating system. Built on a crisp A5 hardbound chassis with 250 fountain-pen-friendly pages, every spread pairs a structured Daily Plan on the left with actionable Meeting Notes and End-of-Day reflection on the right.",
    whoIsItFor: "Designed for working professionals across every function — operations, sales, product, HR, finance, and marketing — as well as organisations looking for a unified onboarding kit or high-utility 2027 corporate gifting diary that employees will genuinely use 365 days a year.",
    howToUse: [
      { title: "Morning Intention (Left Page)", text: "Circle the day of the week, lock in your Top 3 Priorities that genuinely move the needle, and map up to 10 numbered Today's Tasks with completion checkboxes." },
      { title: "Capture & Sketch (Quick Wins Grid)", text: "Use the dot-grid zone at the bottom of the Daily Plan page for fast ideation, diagrams, or recording small breakthroughs during the day." },
      { title: "Run Purposeful Meetings (Right Page)", text: "Write the Agenda and Key Discussions before switching to Action Items paired with a dedicated Owner column so nothing slips between teams." },
      { title: "Close the Loop (End of Day)", text: "Move unresolved items cleanly into Tomorrow's To-Do list, note one daily win, and track your daily Energy level from 1 to 5." }
    ],
    whatMakesItSpecial: [
      "Replaces passive ruled lines with a science-backed two-page daily architecture (Daily Plan + Meeting Notes).",
      "Built-in accountability: dedicated Owner column inside every meeting block turns talk into execution.",
      "Undated flexibility with Day-of-Week circles (M T W T F S S) so zero pages go wasted if you take days off.",
      "100% customisable for teams — add your company logo on the cover and tailor internal metrics on every page."
    ],
    highlights: [
      "Top 3 Priorities highlight box & 10-task Done checklist",
      "Dot-grid Quick Wins & Sketch workspace",
      "Structured Meeting Notes (Agenda, Key Discussions, Action Items + Owner)",
      "To-Do for Tomorrow carryover + End of Day energy tracker (1–5)",
      "A5 Size · Hard Bound · 250 Pages · Customisation Offered"
    ],
    gallery: [
      { src: "images/planners/universal/front-cover.jpg", label: "Front Cover", caption: "2027 Daily Planner — Hardbound Original Sage & Cream Cover" },
      { src: "images/planners/universal/back-cover.jpg", label: "Back Cover", caption: "Back Cover Overview — One Daily Spread for Every Role" },
      { src: "images/planners/universal/daily-plan.jpg", label: "Daily Plan Page", caption: "Inside Left: Top 3 Priorities, 10 Daily Tasks & Quick Wins Dot Grid" },
      { src: "images/planners/universal/meeting-notes.jpg", label: "Meeting Notes Page", caption: "Inside Right: Agenda, Key Discussions, Action Owners & Energy Rating" }
    ]
  },
  csuite: {
    id: "csuite",
    slug: "c-suite-strategy-journal.html",
    name: "The C-Suite Strategy Journal",
    fullTitle: "The C-Suite Strategy Journal 2027",
    tag: "CEOs · CXOs · Leadership Teams",
    tagline: "Decide, delegate and lead. One page to think, one page to move people.",
    mrp: 2000,
    price: 1800,
    discountText: "10% OFF · Save ₹200",
    coverTheme: "Deep Navy Executive",
    thumb: "images/planners/csuite/front-cover.jpg",
    shortDesc: "Built specifically for senior decision-makers: synthesise high-stakes context, isolate the 20% Critical Vectors, clear The Decision Queue, and drive cross-functional accountability through The 'Someone' Matrix.",
    about: "Executives don't need hourly appointment boxes — their calendars already live on phones. What leaders actually need is mental clarity between high-stakes meetings. The C-Suite Strategy Journal 2027 gives leadership a disciplined, executive-grade A5 hardbound workspace with 250 pages built strictly around strategic framing and delegation.",
    whoIsItFor: "Built for CEOs, Founders, COOs, CFOs, VPs, Board Members, and Senior Directors who spend their days synthesising complex trade-offs, aligning stakeholders, and ensuring delegated decisions actually close.",
    howToUse: [
      { title: "Frame the Room (Context & Objectives)", text: "Start any executive session by defining the Context/Topic and separating Strategic Objectives ('The needle') from noise." },
      { title: "Apply the 80/20 Rule (Critical Vectors)", text: "Isolate the Critical Vectors — the 20% of levers creating 80% of business impact — alongside your Core Thesis ('Why?')." },
      { title: "Commit in Writing (The Decision Queue)", text: "Log formal Conclusions inside the dedicated Decision Queue box so choices never get revisited endlessly next quarter." },
      { title: "Delegate Without Micromanaging ('Someone' Matrix)", text: "Flip to the right page to assign Action + Who + Follow-up Vector, while keeping an Unstructured Horizon dot-grid column free for free-form brain dumps." }
    ],
    whatMakesItSpecial: [
      "Zero fluff or micro-scheduling clutter — every square centimetre serves executive thinking and delegation.",
      "The signature 'Someone' Matrix bridges the gap between boardroom strategy and real-world follow-through.",
      "Dedicated Unstructured Horizon dot-grid brain dump column beside structured stakeholder tracking.",
      "Customisation offered for leadership offsites and executive sets with debossed or metallic foil company logos."
    ],
    highlights: [
      "Context / Topic header & Strategic Objectives ('The needle')",
      "Critical Vectors checklist ('The 20%, big impact') & Core Thesis ('Why?')",
      "The Decision Queue for binding conclusions",
      "The 'Someone' Matrix (Action · Who · Follow-Up Vector)",
      "Unstructured Horizon brain-dump grid · A5 Hard Bound · 250 Pages"
    ],
    gallery: [
      { src: "images/planners/csuite/front-cover.jpg", label: "Front Cover", caption: "C-Suite Strategy Journal 2027 — Deep Navy Hardbound Cover" },
      { src: "images/planners/csuite/back-cover.jpg", label: "Back Cover", caption: "Back Cover — Decide, Delegate and Lead" },
      { src: "images/planners/csuite/strategy.jpg", label: "Strategy Page", caption: "Inside Left: Context, Strategic Objectives, Critical Vectors & Decision Queue" },
      { src: "images/planners/csuite/stakeholders.jpg", label: "Stakeholders Matrix", caption: "Inside Right: The 'Someone' Matrix & Unstructured Horizon Brain Dump" }
    ]
  },
  startup: {
    id: "startup",
    slug: "startup-notebook.html",
    name: "The Startup Notebook, Founder Edition",
    fullTitle: "The Startup Notebook, Founder Edition 2027",
    tag: "Founders · Startup Teams · Incubator Cohorts",
    tagline: "Ideas into reality. From the first idea to the first customer, and every sprint in between.",
    mrp: 2000,
    price: 1800,
    discountText: "10% OFF · Save ₹200",
    coverTheme: "Ochre Founder Amber",
    thumb: "images/planners/startup/front-cover.jpg",
    shortDesc: "Your startup operating manual on paper: clarify founder strengths, define TAM/SAM/SOM & competitive moat, sharpen your one-sentence value proposition, map milestones, and execute focused daily sprints.",
    about: "Building a company from zero to one requires holding two opposite timelines in your head at once: the 5-year vision and today's most urgent sprint. The Startup Notebook (Founder Edition) combines a complete startup strategy playbook at the front with repeatable Daily Sprint execution pages across 250 A5 hardbound pages.",
    whoIsItFor: "Crafted for early-stage Founders, Co-founders, Solo Builders, Indie Hackers, Product Leaders, Accelerator/Incubator Cohorts, and Venture Studios turning raw ideas into paying customers.",
    howToUse: [
      { title: "Anchor Your Foundation (Founder & Startup Profiles)", text: "Begin with 'The Founder' reflection (strengths, blind spots, 5-year vision, non-negotiables) and 'The Startup' blueprint (one-line pitch, co-founder equity split, runway in months)." },
      { title: "Sharpen Your Edge (Value Added & Market)", text: "Complete the Value Proposition formula ('We help ___ to ___ so they can ___') and map Competitor Strengths alongside TAM, SAM & SOM." },
      { title: "Chart the Climb (Vision & Milestones)", text: "Lock in where your company will stand one year from now and break it into dated, checkable milestone targets." },
      { title: "Execute Daily Sprints (Plan & Quick Wins)", text: "Focus each workday on the Top 3 needle-moving priorities, clear 10 focused sprint tasks, and reflect alongside inspiring founder quotes." }
    ],
    whatMakesItSpecial: [
      "A complete startup canvas built directly into the opening pages — including Runway (months), Co-founder equity table, and TAM/SAM/SOM sizing in ₹.",
      "Curated motivational quote divider pages from builders like Paul Graham & Uri Levine.",
      "Transitions seamlessly from high-level strategy to high-output daily sprints without switching notebooks.",
      "Ideal for startup team cohorts & accelerators — customisable with incubator or company branding."
    ],
    highlights: [
      "Welcome & Founder Profile (Why I'm building this, Strengths, Non-negotiables)",
      "Startup Canvas (Pitch, Stage tracker, Co-founders & Equity %, Runway)",
      "Value Added framework & Competitor / TAM-SAM-SOM market sizing",
      "1-Year Vision & Milestone tracker + Daily Sprint Plans",
      "Curated Founder Quote dividers · A5 Hard Bound · 250 Pages"
    ],
    gallery: [
      { src: "images/planners/startup/front-cover.jpg", label: "Front Cover", caption: "The Startup Notebook 2027 — Ideas Into Reality (Founder Edition)" },
      { src: "images/planners/startup/back-cover.jpg", label: "Back Cover", caption: "Back Cover Overview — From First Idea to First Customer" },
      { src: "images/planners/startup/welcome-page.jpg", label: "Welcome Page", caption: "Welcome, Founder — Foundation & Ownership Page" },
      { src: "images/planners/startup/the-founder.jpg", label: "The Founder", caption: "Founder Reflection: Purpose, Strengths, Gaps & Non-Negotiables" },
      { src: "images/planners/startup/the-startup.jpg", label: "The Startup", caption: "Startup Blueprint: Pitch, Stage, Co-founders Equity & Runway" },
      { src: "images/planners/startup/value-added.jpg", label: "Value Added", caption: "Core Differentiation & One-Sentence Value Formula" },
      { src: "images/planners/startup/customer-market.jpg", label: "Customer & Market", caption: "Customer Pain, Competitor Matrix & TAM / SAM / SOM Market Size" },
      { src: "images/planners/startup/vision-milestones.jpg", label: "Vision & Milestones", caption: "One-Year Horizon & Target Milestone Tracker" },
      { src: "images/planners/startup/daily-plan.jpg", label: "Daily Sprint Plan", caption: "Daily Execution: Top 3 Priorities, 10 Tasks & Sketch Dot Grid" },
      { src: "images/planners/startup/quote-problem.jpg", label: "Quote Divider 1", caption: "\"Fall in love with the problem, not the solution.\" — Uri Levine" },
      { src: "images/planners/startup/quote-want.jpg", label: "Quote Divider 2", caption: "\"Make something people want.\" — Paul Graham" }
    ]
  },
  event: {
    id: "event",
    slug: "event-planner.html",
    name: "The Event Planner",
    fullTitle: "The Event Planner 2027",
    tag: "Event Agencies · Planners · Stylists · Corporate Offsites",
    tagline: "Plan, coordinate, celebrate. From the first idea to the final toast.",
    mrp: 2000,
    price: 1800,
    discountText: "10% OFF · Save ₹200",
    coverTheme: "Celebration Ivory & Burgundy",
    thumb: "images/planners/event/front-cover.jpg",
    shortDesc: "Eliminate last-minute chaos and missed vendor calls. Keep event briefs, client & vendor contacts, catering/decor/AV leads, task due dates, and check-ins organised in one rugged hardbound book.",
    about: "Live events, weddings, conferences, and brand activations leave zero margin for forgotten details. The Event Planner 2027 replaces messy WhatsApp threads and scattered spreadsheets with a dedicated, battle-tested A5 hardbound command book of 250 structured pages designed for on-site reliability.",
    whoIsItFor: "Tailored for Event Management Agencies, Wedding Planners, Experiential Marketing Teams, Stylists, Corporate Admin & HR Offsite Organisers, and Production Coordinators running multiple events.",
    howToUse: [
      { title: "Lock the Event Blueprint (Event Details)", text: "Record Event Name, Date, Time, Guest Count, Venue, Event Category (Wedding / Corporate / Social / Other), and the overarching Brief/Objective." },
      { title: "Build Your Command Directory (People Involved)", text: "Centralise direct names and phone numbers for Client, Event Manager, Catering, Decor, Photography, and Entertainment on page one so you never scramble on event day." },
      { title: "Drive Execution (Tasks to Do)", text: "Track every pre-event and on-site deliverable with checkboxes and strict Due Dates." },
      { title: "Stay Aligned (Notes & Check-ins)", text: "Use the Notes & Check-ins box at the bottom of every task sheet to log client approvals, vendor revisions, and real-time timeline shifts." }
    ],
    whatMakesItSpecial: [
      "Built specifically around event-industry workflows (Catering, Decor, Photography, Entertainment roles pre-mapped).",
      "Compact A5 hardbound durability built to survive backstage, venue walkthroughs, and production sites without bending.",
      "Replaces 'last-minute chaos' and 'missed calls' with crystal-clear due-date checklists.",
      "Customisable with your event agency's logo and branded pages for agency-wide production teams."
    ],
    highlights: [
      "Event Details card (Date, Time, Guests, Venue, Type & Objective)",
      "Pre-mapped People Involved directory (Client, Manager, Catering, Decor, Photo, AV)",
      "Structured Tasks-to-Do checklist with Due Dates",
      "Dedicated Notes & Check-ins box for clients, vendors & timelines",
      "A5 Size · Hard Bound · 250 Pages · Customisation Offered"
    ],
    gallery: [
      { src: "images/planners/event/front-cover.jpg", label: "Front Cover", caption: "Celebration — Event Planner 2027 Hardbound Cover" },
      { src: "images/planners/event/back-cover.jpg", label: "Back Cover", caption: "Back Cover — Plan, Coordinate, Celebrate" },
      { src: "images/planners/event/event-details.jpg", label: "Event Details", caption: "Inside Left: Event Brief, Venue, Guest Count & People Involved Matrix" },
      { src: "images/planners/event/tasks.jpg", label: "Tasks & Check-ins", caption: "Inside Right: Tasks to Do with Due Dates & Vendor Check-in Notes" }
    ]
  }
};
