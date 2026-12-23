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
  retailQuantities: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  commonSpecs: ["A5 Size", "Hard Bound", "250 Pages", "Customisation Offered"]
};

window.PAPPERCHK_PRODUCTS = {
  universal: {
    id: "universal",
    category: "planners",
    slug: "universal-planner.html",
    name: "The Universal Planner",
    fullTitle: "The Universal Planner 2027",
    tag: "Daily Productivity · All Roles",
    tagline: "Small steps, big progress. One daily spread for every role.",
    specSummary: "A5 · Hard Bound · 250 Pages",
    mrp: 2000,
    price: 1800,
    thumb: "images/planners/universal/front-cover.jpg",
    gallery: [
      { src: "images/planners/universal/front-cover.jpg", label: "Front Cover", caption: "2027 Daily Planner — Hard Bound Front Cover" },
      { src: "images/planners/universal/back-cover.jpg", label: "Back Cover", caption: "Back Cover — One Daily Spread for Every Role" },
      { src: "images/planners/universal/daily-plan.jpg", label: "Daily Plan", caption: "Inside Left: Top 3 Priorities, 10 Daily Tasks & Quick Wins Grid" },
      { src: "images/planners/universal/meeting-notes.jpg", label: "Meeting Notes", caption: "Inside Right: Agenda, Key Discussions, Action Owners & Energy Rating" }
    ]
  },
  csuite: {
    id: "csuite",
    category: "planners",
    slug: "c-suite-strategy-journal.html",
    name: "The C-Suite Strategy Journal",
    fullTitle: "The C-Suite Strategy Journal 2027",
    tag: "Leadership · Executive Strategy",
    tagline: "Decide, delegate and lead. One page to think, one page to move people.",
    specSummary: "A5 · Hard Bound · 250 Pages",
    mrp: 2000,
    price: 1800,
    thumb: "images/planners/csuite/front-cover.jpg",
    gallery: [
      { src: "images/planners/csuite/front-cover.jpg", label: "Front Cover", caption: "C-Suite Strategy Journal 2027 — Hard Bound Front Cover" },
      { src: "images/planners/csuite/back-cover.jpg", label: "Back Cover", caption: "Back Cover — Decide, Delegate and Lead" },
      { src: "images/planners/csuite/strategy.jpg", label: "Strategy Page", caption: "Inside Left: Context, Objectives, Critical Vectors & Decision Queue" },
      { src: "images/planners/csuite/stakeholders.jpg", label: "Someone Matrix", caption: "Inside Right: The 'Someone' Matrix & Unstructured Horizon Grid" }
    ]
  },
  startup: {
    id: "startup",
    category: "planners",
    slug: "startup-notebook.html",
    name: "The Startup Notebook, Founder Edition",
    fullTitle: "The Startup Notebook, Founder Edition 2027",
    tag: "Founders · Startup Teams",
    tagline: "Ideas into reality. From first idea to first customer, and every sprint in between.",
    specSummary: "A5 · Hard Bound · 250 Pages",
    mrp: 2000,
    price: 1800,
    thumb: "images/planners/startup/front-cover.jpg",
    gallery: [
      { src: "images/planners/startup/front-cover.jpg", label: "Front Cover", caption: "The Startup Notebook 2027 — Founder Edition Cover" },
      { src: "images/planners/startup/back-cover.jpg", label: "Back Cover", caption: "Back Cover Overview — From First Idea to First Customer" },
      { src: "images/planners/startup/welcome-page.jpg", label: "Welcome", caption: "Welcome, Founder — Ownership & Foundation" },
      { src: "images/planners/startup/the-founder.jpg", label: "The Founder", caption: "Founder Reflection: Purpose, Strengths & Non-Negotiables" },
      { src: "images/planners/startup/the-startup.jpg", label: "The Startup", caption: "Startup Blueprint: Pitch, Stage, Equity % & Runway" },
      { src: "images/planners/startup/value-added.jpg", label: "Value Added", caption: "Differentiation & One-Sentence Value Formula" },
      { src: "images/planners/startup/customer-market.jpg", label: "Market Size", caption: "Customer Pain, Competitor Matrix & TAM / SAM / SOM" },
      { src: "images/planners/startup/vision-milestones.jpg", label: "Milestones", caption: "One-Year Vision & Milestone Target Tracker" },
      { src: "images/planners/startup/daily-plan.jpg", label: "Daily Sprint", caption: "Daily Execution: Top 3 Priorities, 10 Tasks & Sketch Grid" },
      { src: "images/planners/startup/quote-problem.jpg", label: "Quote 1", caption: "\"Fall in love with the problem, not the solution.\" — Uri Levine" },
      { src: "images/planners/startup/quote-want.jpg", label: "Quote 2", caption: "\"Make something people want.\" — Paul Graham" }
    ]
  },
  event: {
    id: "event",
    category: "planners",
    slug: "event-planner.html",
    name: "The Event Planner",
    fullTitle: "The Event Planner 2027",
    tag: "Event Agencies · Planners · Stylists",
    tagline: "Plan, coordinate, celebrate. From the first idea to the final toast.",
    specSummary: "A5 · Hard Bound · 250 Pages",
    mrp: 2000,
    price: 1800,
    thumb: "images/planners/event/front-cover.jpg",
    gallery: [
      { src: "images/planners/event/front-cover.jpg", label: "Front Cover", caption: "Event Planner 2027 — Hard Bound Front Cover" },
      { src: "images/planners/event/back-cover.jpg", label: "Back Cover", caption: "Back Cover — Plan, Coordinate, Celebrate" },
      { src: "images/planners/event/event-details.jpg", label: "Event Details", caption: "Inside Left: Event Brief, Venue, Guests & Contacts Directory" },
      { src: "images/planners/event/tasks.jpg", label: "Tasks & Notes", caption: "Inside Right: Tasks with Due Dates & Check-in Notes" }
    ]
  },
  "desk-calendar": {
    id: "desk-calendar",
    category: "calendars",
    slug: "desk-calendar.html",
    name: "The 2027 Desk Calendar",
    fullTitle: "The 2027 Architectural Desk Calendar",
    tag: "Desk Stand · 12 Monthly Spreads",
    tagline: "Stand-up wire-bound 2027 desk easel with monthly Bauhaus art, holidays, and notes.",
    specSummary: "Wire-Bound Easel · 12 Months 2027",
    mrp: 500,
    price: 380,
    thumb: "images/catalog/desk-calendar.jpg",
    gallery: [
      { src: "images/catalog/desk-calendar.jpg", label: "Front Easel", caption: "2027 Architectural Desk Calendar — Bauhaus Artwork, Holiday Markers & Notes" }
    ]
  },
  "todo-notepad": {
    id: "todo-notepad",
    category: "notepads",
    slug: "todo-notepad.html",
    name: "The TODO Daily List Notepad",
    fullTitle: "The TODO Daily List Top-Spiral Notepad",
    tag: "Daily Focus · Top-Spiral Pad",
    tagline: "Tall desk checklist pad with numbered dividers, Top 3 Priorities, 14 tasks & notes.",
    specSummary: "Top-Spiral Pad · Priority & Task Tracker",
    mrp: 350,
    price: 280,
    thumb: "images/catalog/todo-notepad-cover.jpg",
    gallery: [
      { src: "images/catalog/todo-notepad-cover.jpg", label: "Front Cover", caption: "TODO Daily List Notepad — Deep Navy Matte Cover & Numbered Dividers" },
      { src: "images/catalog/todo-notepad-inside.jpg", label: "Daily Sheet", caption: "Inside Sheet: Date, Day Circles, Top 3 Priorities, 14 Task Checkboxes & Notes" }
    ]
  }
};
