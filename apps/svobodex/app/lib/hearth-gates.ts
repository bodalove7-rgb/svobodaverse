export type Gate = {
  number: string;
  title: string;
  short: string;
  symbol: string;
  color: string;
  description: string;
  highlights: Array<{ eyebrow: string; title: string; detail: string }>;
};

export const gates: Gate[] = [
  {
    number: "01", title: "Family Board", short: "Messages", symbol: "✦", color: "#20df8e",
    description: "The living family whiteboard: important messages stay visible, readable, and easy to return to.",
    highlights: [
      { eyebrow: "PINNED", title: "Forest weekend planning", detail: "Three replies · updated today" },
      { eyebrow: "FROM MOM", title: "Dinner on Sunday?", detail: "Everyone can answer in one place" },
      { eyebrow: "FAMILY NOTE", title: "Uncle's recovery check-in", detail: "Ordinary care coordination · not medical records" },
    ],
  },
  {
    number: "02", title: "Calendar & Plans", short: "Gatherings", symbol: "▣", color: "#e8cf36",
    description: "A calm shared view of visits, appointments, birthdays, and plans—with review before anything is saved.",
    highlights: [
      { eyebrow: "SATURDAY", title: "Quartz field day", detail: "8:00 AM · sample gathering" },
      { eyebrow: "NEXT WEEK", title: "Family supper", detail: "Suggested time · not yet confirmed" },
      { eyebrow: "CALENDARS", title: "Google + Outlook staged", detail: "No real events changed" },
    ],
  },
  {
    number: "03", title: "Family Rooms", short: "Our people", symbol: "⌂", color: "#ff884f",
    description: "Four personal rooms for interests, shared details, and conversations—with the shared audience visible.",
    highlights: [
      { eyebrow: "BODA", title: "Field notes & making", detail: "Geology · gemology · Svobodaverse" },
      { eyebrow: "MOM", title: "Books & care", detail: "Reading · nursing knowledge" },
      { eyebrow: "BROTHER + UNCLE", title: "Music meets the forest", detail: "Guitar · mindfulness · entomology" },
    ],
  },
  {
    number: "04", title: "Photo Hive", short: "Images", symbol: "▧", color: "#ff5b79",
    description: "A family-controlled image board for trips, discoveries, and creations—with the audience made explicit before uploading.",
    highlights: [
      { eyebrow: "NEW ALBUM", title: "Crystal country", detail: "Prototype collection" },
      { eyebrow: "LOCAL CREATION", title: "Guardian tiger study", detail: "Image-generator bridge planned" },
      { eyebrow: "PRIVACY", title: "Public family hive", detail: "Only upload media intended for this shared website" },
    ],
  },
  {
    number: "05", title: "Search & Archive", short: "Find anything", symbol: "⌕", color: "#fa4bbc",
    description: "Search messages, plans, people, and discoveries by ordinary words instead of scrolling through old texts.",
    highlights: [
      { eyebrow: "TRY A SEARCH", title: "car · book · quartz", detail: "Results show where and when it appeared" },
      { eyebrow: "ARCHIVE", title: "Knowledge stays findable", detail: "Weekly features are preserved" },
      { eyebrow: "CONTROL", title: "Search respects privacy", detail: "Private rooms do not leak into family results" },
    ],
  },
  {
    number: "06", title: "Time & Weather", short: "Family sky", symbol: "☼", color: "#c35dff",
    description: "Four family regions, live Arizona time, weather, Cosmic Earth, the Ground Map, and the shared sky.",
    highlights: [
      { eyebrow: "TWO SURFACES", title: "Cosmic Earth + Ground Map", detail: "Calculated sky and detailed geography" },
      { eyebrow: "FAMILY SKY", title: "The sky above every hearth", detail: "Astronomy foundation active" },
      { eyebrow: "WEATHER", title: "Regional context", detail: "Exact homes stay outside prompts" },
    ],
  },
  {
    number: "07", title: "Books & Stories", short: "Reading room", symbol: "▤", color: "#846cff",
    description: "A warm reading room for recommendations, family conversation, and a shared book of the week.",
    highlights: [
      { eyebrow: "BOOK OF THE WEEK", title: "The Hidden Life of Trees", detail: "A family reading invitation" },
      { eyebrow: "MOM'S SHELF", title: "Three new possibilities", detail: "Recommendations remain editable" },
      { eyebrow: "BOOK CLUB", title: "Read together, slowly", detail: "Notes without pressure" },
    ],
  },
  {
    number: "08", title: "Music & Harmony", short: "Listen & share", symbol: "♫", color: "#497eff",
    description: "Share songs, guitar practice, violin-led classical pieces, bluegrass, country, and what the music awakens.",
    highlights: [
      { eyebrow: "SHARE A SONG", title: "This week's listening path", detail: "Country · fiddle · family selection" },
      { eyebrow: "BROTHER'S CORNER", title: "Guitar notebook", detail: "Practice ideas and recordings" },
      { eyebrow: "HARMONY", title: "What did you notice?", detail: "A one-line reflection is enough" },
    ],
  },
  {
    number: "09", title: "Insects & Nature", short: "Field cabinet", symbol: "✺", color: "#21bfee",
    description: "An entomologist's field cabinet for beetles, butterflies, habitats, observations, and reliable sources.",
    highlights: [
      { eyebrow: "INSECT OF THE WEEK", title: "Arizona Hercules beetle", detail: "Dynastes grantii · field portrait" },
      { eyebrow: "FOREST NOTE", title: "Monsoon emergence watch", detail: "A family observation prompt" },
      { eyebrow: "SOURCE TRAIL", title: "Learn beyond the blurb", detail: "Every feature can link to its source" },
    ],
  },
  {
    number: "10", title: "Rocks & Discovery", short: "Field atlas", symbol: "◇", color: "#19d8cc",
    description: "A geology and gemology field atlas for minerals, rockhounding notes, localities, and discoveries.",
    highlights: [
      { eyebrow: "MINERAL OF THE WEEK", title: "Quartz: pressure made visible", detail: "Silicate · trigonal · Mohs 7" },
      { eyebrow: "FIELD LOG", title: "Forest vein notes", detail: "Prototype locality" },
      { eyebrow: "IMAGE RESONANCE", title: "Make a crystal study", detail: "Prompt coaching planned" },
    ],
  },
  {
    number: "11", title: "Health & Care", short: "Family body", symbol: "✚", color: "#29d675",
    description: "Educational anatomy, care notes, and questions for a clinician—never diagnosis or replacement for medical care.",
    highlights: [
      { eyebrow: "BODY EXPLORER", title: "Lumbar spine · L3", detail: "Educational anatomy view planned" },
      { eyebrow: "CARE NOTES", title: "Questions for the appointment", detail: "Organize; do not diagnose" },
      { eyebrow: "BOUNDARY", title: "Learning and preparation", detail: "Urgent needs go to emergency services" },
    ],
  },
  {
    number: "12", title: "Knowledge Share", short: "Weekly flight", symbol: "❋", color: "#8edb39",
    description: "One welcoming landing place for weekly books, insects, music, geology, and family discoveries.",
    highlights: [
      { eyebrow: "FOUR NEW THREADS", title: "This week's learning flight", detail: "Book · beetle · song · mineral" },
      { eyebrow: "FAMILY CONTRIBUTION", title: "Add something you discovered", detail: "A link, photo, note, or question" },
      { eyebrow: "ARCHIVE", title: "Nothing interesting is lost", detail: "Return by topic, person, or date" },
    ],
  },
];

