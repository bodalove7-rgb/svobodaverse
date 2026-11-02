(function (root, factory) {
  const registry = factory();
  if (typeof module === "object" && module.exports) module.exports = registry;
  root.SVOBODAVERSE_LIGHTNING_ATLAS = registry;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sections = [
    {
      id: "overview",
      number: 1,
      title: "Lightning Overview",
      subtitle: "Atmospheric electricity from storm scale to planetary scale",
      accent: "#46e5ff",
      summary: "Lightning is a rapid electrical discharge in the atmosphere. It transfers charge through channels of ionized gas, but the exact initiation of lightning inside storms remains an active research problem.",
      facts: [
        "Most lightning never reaches the ground; much of it remains within or between clouds.",
        "A visible flash can contain multiple strokes and many branching channel segments.",
        "Observation method matters: cameras, radio networks, electric-field instruments, and satellites each reveal a different part of the event.",
      ],
      sourceIds: ["noaa-nssl-lightning-basics", "noaa-nssl-lightning-faq", "noaa-nssl-lightning-detection"],
    },
    {
      id: "charge-separation",
      number: 2,
      title: "Charge Separation",
      subtitle: "How a storm builds an electric field",
      accent: "#79c9ff",
      summary: "Collisions among ice particles, graupel, and supercooled water inside turbulent updrafts help separate charge. Larger particles and smaller ice crystals are sorted by storm motion, building electrically distinct regions.",
      facts: [
        "Storm electrification depends on microphysics, temperature, water phase, and vigorous vertical motion.",
        "The atmosphere normally resists electric current; sufficiently strong fields and local processes can create conducting paths.",
        "Charge maps are models constrained by field measurements, laboratory studies, radar, and lightning observations—not direct pictures of every charged particle.",
      ],
      sourceIds: ["noaa-nssl-lightning-basics", "noaa-nssl-lightning-faq"],
    },
    {
      id: "flash-anatomy",
      number: 3,
      title: "Anatomy of a Flash",
      subtitle: "Leaders, streamers, attachment, strokes, and continuing current",
      accent: "#a8b6ff",
      summary: "Lightning develops through branching leaders that extend conductive pathways. When descending and upward channels connect, a bright return stroke can race along the established path; additional strokes may reuse it.",
      facts: [
        "A stepped leader advances in irregular increments and is much dimmer than the return stroke.",
        "Objects on the ground can launch upward streamers before attachment.",
        "Flicker often records several strokes along one channel rather than several unrelated bolts.",
      ],
      sourceIds: ["noaa-nssl-lightning-basics", "noaa-nssl-lightning-faq"],
    },
    {
      id: "families",
      number: 4,
      title: "Lightning Families",
      subtitle: "Classify by path, polarity, origin, and environment",
      accent: "#8c72ff",
      summary: "Lightning is classified by where the discharge travels, its polarity, its direction, and the environment that produces it. Apparent color is described separately because color alone does not establish a physical type.",
      facts: [
        "Intracloud lightning is the most common broad family.",
        "Cloud-to-ground flashes can transfer negative or positive charge; positive flashes are less common but can be especially energetic.",
        "Upward lightning can initiate from tall structures, while bolts from the blue travel outward from a storm before reaching ground in comparatively clear air.",
      ],
      sourceIds: ["noaa-nssl-lightning-types", "noaa-nssl-lightning-faq"],
    },
    {
      id: "upper-atmosphere",
      number: 5,
      title: "Upper-Atmosphere Electrical Events",
      subtitle: "Sprites, halos, blue jets, gigantic jets, ELVES, and terrestrial gamma-ray flashes",
      accent: "#ff5fae",
      summary: "Transient luminous events occur above thunderstorms and can span tens to hundreds of kilometers. They are linked to storm electricity but differ in altitude, shape, duration, and initiating process from ordinary lightning channels near the ground.",
      facts: [
        "Sprites are brief red emissions in the mesosphere, often tens of kilometers across.",
        "Gigantic jets can form an electrical bridge from storm tops near 20 km toward the upper atmosphere near 100 km.",
        "ELVES are rapidly expanding rings produced in the lower ionosphere by electromagnetic pulses and can reach roughly 320 km across.",
      ],
      sourceIds: ["nasa-spritacular", "nasa-gigantic-jet-2025", "nasa-elves-scale", "nasa-storms-from-space"],
    },
    {
      id: "color-appearance",
      number: 6,
      title: "Color and Appearance",
      subtitle: "Emission, atmosphere, distance, and camera all shape what we see",
      accent: "#ff77d5",
      summary: "Lightning often appears white, blue-white, violet, yellow, orange, or red. Atmospheric scattering, dust, haze, moisture, distance, exposure, sensor response, and white balance can all change the recorded color.",
      facts: [
        "Color is an observation to explain, not a stand-alone lightning classification.",
        "Red sprites and blue jets have altitude- and gas-dependent emissions distinct from ordinary channel photographs.",
        "A scientifically useful image record includes time, location, exposure, lens, sensor, distance estimate, and processing notes.",
      ],
      sourceIds: ["noaa-nssl-lightning-faq", "nasa-spritacular", "nasa-gigantic-jet-2025"],
    },
    {
      id: "thunder",
      number: 7,
      title: "Thunder",
      subtitle: "The acoustic body of lightning",
      accent: "#ffd24a",
      summary: "Thunder is the acoustic shock wave created when lightning heats its channel extremely rapidly and the surrounding air expands explosively. Channel geometry, distance, terrain, and atmospheric temperature structure shape what reaches the listener.",
      facts: [
        "Nearby thunder retains more high-frequency energy and may sound like a snap, tear, or explosive crack.",
        "Distant thunder becomes lower and more continuous because high frequencies are absorbed more quickly and sound arrives from different channel segments at different times.",
        "A practical approximation is about five seconds per mile or three seconds per kilometer between flash and thunder—but hearing thunder already means it is time to seek safe shelter.",
      ],
      sourceIds: ["noaa-jetstream-thunder", "noaa-nssl-lightning-basics", "nws-lightning-safety"],
    },
    {
      id: "observation-detection",
      number: 8,
      title: "Observation and Detection",
      subtitle: "Photons, radio signals, fields, spectra, and mapped channels",
      accent: "#45f0ce",
      summary: "No single instrument sees all of lightning. Optical sensors detect illuminated cloud regions, radio networks locate electromagnetic signals, Lightning Mapping Arrays reconstruct channel activity, and electric-field instruments measure local changes.",
      facts: [
        "The GOES-R Geostationary Lightning Mapper continuously observes near-infrared optical transients across broad regions.",
        "Lightning Mapping Arrays use time-of-arrival measurements from multiple stations to map many channel segments in three dimensions.",
        "High-speed video, spectroscopy, radar, and in-situ balloon measurements connect visible behavior with storm structure and microphysics.",
      ],
      sourceIds: ["noaa-nssl-lightning-detection", "goes-r-glm"],
    },
    {
      id: "fulgurites",
      number: 9,
      title: "Fulgurites and Lightning Geology",
      subtitle: "When discharge becomes glass, texture, mineral, and geological evidence",
      accent: "#f6a94f",
      summary: "A lightning strike can melt or transform sand, soil, clay, or rock into a fulgurite. The specimen may preserve a branching exterior, glassy core, vesicles, shocked grains, new phases, and chemical reduction products.",
      facts: [
        "Fulgurites are geological products of lightning, not frozen lightning bolts.",
        "Optical microscopy, SEM, TEM, Raman spectroscopy, XRD, EBSD, and EDS reveal different scales of texture and chemistry.",
        "One open-access study documented a glassy clay fulgurite with microscopic iron-phosphide and native-iron spherules, linking lightning geology with early-Earth chemistry questions.",
      ],
      sourceIds: ["noaa-nssl-lightning-faq", "nature-fulgurite-phosphorus-2021", "srep-fulgurite-microstructures-2021", "srep-experimental-fulgurites-2023"],
    },
    {
      id: "history",
      number: 10,
      title: "History of Lightning Knowledge",
      subtitle: "Observation, experiment, instruments, safety, and changing explanations",
      accent: "#ff8f70",
      summary: "Lightning knowledge developed through many observers, experimenters, instrument makers, meteorologists, and communities. The familiar Franklin story is part of a wider history and must be told without turning one person into the whole discovery.",
      facts: [
        "Franklin proposed an experiment for testing storm-cloud electricity; Thomas-Francois Dalibard carried out the successful Marly-la-Ville experiment in May 1752.",
        "The first credible camera evidence of sprites was captured accidentally in 1989, opening a modern field of upper-atmosphere electrical research.",
        "Cultural accounts will be added only through tradition-specific sources and attribution, never as one flattened mythology list.",
      ],
      sourceIds: ["founders-dalibard-1752", "loc-franklin-electricity-1753", "nasa-spritacular"],
    },
    {
      id: "safety-arizona",
      number: 11,
      title: "Safety and Arizona Monsoons",
      subtitle: "Wonder never replaces shelter",
      accent: "#ff616f",
      summary: "There is no safe place outdoors during a thunderstorm. The safest practical responses are to enter a substantial enclosed building or a fully enclosed metal-topped vehicle and to follow current National Weather Service guidance.",
      facts: [
        "If you can hear thunder, you are close enough to be struck and should move to safe shelter.",
        "Open shelters, isolated trees, ridges, exposed rock, water, and metal fences do not make a storm safe.",
        "Arizona field plans should account for rapid monsoon development, flash flooding, heat, limited shelter, and the time required to return from remote terrain.",
      ],
      sourceIds: ["nws-lightning-safety", "nws-phoenix-monsoon-safety"],
    },
    {
      id: "extremes-frontiers",
      number: 12,
      title: "Extremes and Frontiers",
      subtitle: "Megaflashes, hotspot storms, rare captures, and questions still open",
      accent: "#e8f4ff",
      summary: "Record lightning pushes beyond what older instruments could observe. New geostationary sensors reveal continent-scale flashes, while rare upper-atmosphere events and storm electrification continue to present unresolved questions.",
      facts: [
        "The WMO-certified longest single flash extended 829 +/- 8 km from eastern Texas toward Kansas City in October 2017; it was found through later reanalysis of GOES-16 observations.",
        "The WMO-certified longest-duration single flash lasted 17.102 +/- 0.002 seconds over Uruguay and northern Argentina in June 2020.",
        "Lake Maracaibo, Venezuela, is Earth's principal lightning hotspot in a 16-year satellite climatology; persistent local winds, warm water, terrain, and nocturnal convection help storms recur there.",
      ],
      sourceIds: ["wmo-megaflash-record-2025", "noaa-lightning-hotspots", "goes-r-glm", "nasa-spritacular"],
    },
  ];

  const phenomena = [
    ["intracloud", "Intracloud", "families", "Within one cloud", "The most common broad lightning family; channels redistribute charge inside a storm.", "#eefcff", "noaa-nssl-lightning-types"],
    ["negative-cg", "Negative cloud-to-ground", "families", "Cloud to ground", "A downward leader commonly transfers negative charge toward the ground and meets upward streamers.", "#8fd7ff", "noaa-nssl-lightning-types"],
    ["positive-cg", "Positive cloud-to-ground", "families", "Cloud to ground", "Less common than negative flashes; often connected with large charge regions and capable of strong effects.", "#ffd45e", "noaa-nssl-lightning-types"],
    ["cloud-to-air", "Cloud-to-air", "families", "Cloud to surrounding air", "A channel leaves the cloud but does not connect to the ground or another cloud.", "#b8ecff", "noaa-nssl-lightning-types"],
    ["upward", "Upward lightning", "families", "Ground or structure upward", "A tall structure can initiate a leader that propagates upward toward storm charge.", "#5ee7ca", "noaa-nssl-lightning-types"],
    ["bolt-from-blue", "Bolt from the blue", "families", "Storm outward to distant ground", "A flash exits the storm, travels through clearer air, then reaches ground away from the rain core.", "#73a7ff", "noaa-nssl-lightning-faq"],
    ["spider", "Spider lightning", "families", "Broad horizontal cloud channels", "Long channels crawl across stratiform cloud regions and can reveal storm-scale charge structure.", "#d9b1ff", "noaa-nssl-lightning-types"],
    ["volcanic", "Volcanic lightning", "families", "Electrified eruption plume", "Particle collisions, fragmentation, ash, and ice processes can electrify eruption plumes.", "#ff7c4f", "noaa-nssl-lightning-types"],
    ["thundersnow", "Thundersnow", "families", "Electrified snowfall", "Lightning and thunder can occur in strongly convective winter storms, though the environment differs from a summer thunderstorm.", "#d8f8ff", "noaa-nssl-lightning-types"],
    ["sprite", "Sprite", "upper-atmosphere", "Mesosphere, commonly near 80 km", "A brief reddish event above a storm, often shaped like columns, carrots, or jellyfish with fine tendrils.", "#ff557e", "nasa-spritacular"],
    ["halo", "Sprite halo", "upper-atmosphere", "Lower ionosphere / upper mesosphere", "A diffuse disk-like glow that may precede or accompany sprites.", "#ff94b8", "nasa-spritacular"],
    ["blue-jet", "Blue jet", "upper-atmosphere", "Cloud top into stratosphere", "A blue, cone-like upward discharge that rises from the top of a thunderstorm.", "#4fa8ff", "nasa-spritacular"],
    ["gigantic-jet", "Gigantic jet", "upper-atmosphere", "Storm top toward about 100 km", "A rare upward discharge creating a large electrical connection between a thunderstorm and the upper atmosphere.", "#6b79ff", "nasa-gigantic-jet-2025"],
    ["elve", "ELVE", "upper-atmosphere", "Lower ionosphere", "An extremely brief expanding ring caused by the electromagnetic pulse from powerful lightning.", "#ef66ff", "nasa-spritacular"],
    ["tgf", "Terrestrial gamma-ray flash", "upper-atmosphere", "Thunderstorm-associated high-energy emission", "A brief burst of gamma rays associated with strong thunderstorm electrical activity; it is measured, not safely observed by eye.", "#fff57c", "nasa-storms-from-space"],
  ].map(([id, name, sectionId, range, summary, color, sourceId]) => Object.freeze({ id, name, sectionId, range, summary, color, sourceIds: Object.freeze([sourceId]) }));

  const records = [
    { id: "longest-distance", sectionId: "extremes-frontiers", label: "Longest certified flash", value: "829 +/- 8 km", context: "Eastern Texas toward Kansas City, 22 October 2017; certified by WMO in 2025 after satellite-data reanalysis.", sourceIds: ["wmo-megaflash-record-2025"] },
    { id: "longest-duration", sectionId: "extremes-frontiers", label: "Longest certified duration", value: "17.102 +/- 0.002 seconds", context: "Uruguay and northern Argentina, 18 June 2020.", sourceIds: ["wmo-megaflash-record-2025"] },
    { id: "global-hotspot", sectionId: "extremes-frontiers", label: "Principal global hotspot", value: "Lake Maracaibo", context: "A 16-year satellite climatology identified the Venezuelan lake region as Earth's leading lightning hotspot.", sourceIds: ["noaa-lightning-hotspots"] },
    { id: "first-sprite-camera", sectionId: "history", label: "First credible sprite camera evidence", value: "1989", context: "Captured accidentally during low-light camera testing, opening modern sprite research.", sourceIds: ["nasa-spritacular"] },
    { id: "iss-gigantic-jet", sectionId: "upper-atmosphere", label: "Rare ISS capture", value: "3 July 2025", context: "NASA astronaut Nichole Ayers photographed a gigantic jet from the International Space Station.", sourceIds: ["nasa-gigantic-jet-2025"] },
  ].map((record) => Object.freeze({ ...record, sourceIds: Object.freeze(record.sourceIds) }));

  const media = [
    {
      id: "noaa-cloud-lightning",
      sectionId: "families",
      kind: "photograph",
      path: "assets/classroom-lightning/noaa-cloud-lightning.jpg",
      title: "Cloud-to-cloud lightning",
      alt: "Branching cloud-to-cloud lightning illuminating a dark thunderstorm",
      caption: "Visible branching morphology is only one optical view of a much larger electrical event.",
      credit: "NOAA Photo Library / NOAA National Severe Storms Laboratory",
      rights: "NOAA public-domain media; credit retained.",
      sourceIds: ["noaa-cloud-lightning-photo"],
    },
    {
      id: "nasa-gigantic-jet",
      sectionId: "upper-atmosphere",
      kind: "spaceborne photograph and comparison",
      path: "assets/classroom-lightning/nasa-gigantic-jet.png",
      title: "Gigantic jet and sprite seen from orbit",
      alt: "NASA comparison showing a gigantic jet rising above a thunderstorm and a red sprite seen from space",
      caption: "Gigantic jets rise directly from cloud tops; sprites occur separately and higher after powerful lightning.",
      credit: "NASA astronaut Nichole Ayers and NASA astronauts aboard Expedition 44",
      rights: "NASA media; credit retained. Verify the source page before redistribution outside this educational app.",
      sourceIds: ["nasa-gigantic-jet-2025"],
    },
    {
      id: "fulgurite-macro",
      sectionId: "fulgurites",
      kind: "specimen photograph",
      path: "assets/classroom-lightning/fulgurite-macro-cc-by.png",
      title: "Clay fulgurite cross-section",
      alt: "Cross-section of a clay fulgurite with a dark glassy interior and burnt soil exterior beside a ten-centimeter scale bar",
      caption: "A lightning-transformed clay-rich soil specimen; scale bar 10 cm.",
      credit: "Hess, Piazolo, and Harvey, Nature Communications 12, 1535 (2021)",
      rights: "CC BY 4.0; unmodified figure reproduced with attribution.",
      sourceIds: ["nature-fulgurite-phosphorus-2021"],
    },
    {
      id: "fulgurite-microscopy",
      sectionId: "fulgurites",
      kind: "optical microscopy, SEM, spectroscopy, and elemental mapping",
      path: "assets/classroom-lightning/fulgurite-microscopy-cc-by.png",
      title: "From centimeter scale to micron scale",
      alt: "Scientific figure showing a fulgurite microscope map, SEM silicon map, Raman spectra, and elemental maps with centimeter to micrometer scale bars",
      caption: "Optical microscopy and SEM-based maps distinguish the glassy core, vesicular rim, quartz, and microscopic iron-phosphide and native-iron spherules.",
      credit: "Hess, Piazolo, and Harvey, Nature Communications 12, 1535 (2021)",
      rights: "CC BY 4.0; unmodified figure reproduced with attribution.",
      sourceIds: ["nature-fulgurite-phosphorus-2021"],
    },
  ].map((item) => Object.freeze({ ...item, sourceIds: Object.freeze(item.sourceIds) }));

  const thunderProfiles = [
    ["distant", "Distant roll", "Low, extended rumble after higher frequencies have been absorbed and arrival times have spread out."],
    ["mountain", "Mountain echo", "A layered rumble with reflected sound arriving from terrain after the direct wave."],
    ["close", "Close crack", "A sharp, startling onset rich in higher frequencies, followed by a shorter rolling tail."],
    ["monsoon", "Monsoon field", "A broad crack-and-rumble profile intended to evoke an Arizona storm while remaining a synthetic educational sound."],
  ].map(([id, name, summary]) => Object.freeze({ id, name, summary }));

  const sectionById = Object.freeze(Object.fromEntries(sections.map((section) => [section.id, Object.freeze({ ...section, facts: Object.freeze(section.facts), sourceIds: Object.freeze(section.sourceIds) })])));
  const normalizedSections = Object.freeze(sections.map((section) => sectionById[section.id]));

  return Object.freeze({
    version: "0.2.0",
    status: "lightning_chamber_v0.2a_sourced_core",
    chamberId: "lightning-chamber",
    canonicalName: "The Twelvefold Lightning Atlas",
    subtitle: "Atmospheric electricity, thunder, sky-fire, stone memory, safety, and unfinished questions",
    evidenceBoundary: "Facts, measured records, model-based explanations, historical interpretation, visual appearance, and unresolved questions remain visibly distinct.",
    safetyBoundary: "This chamber never replaces current National Weather Service guidance. If thunder is audible, seek appropriate shelter now; do not remain outdoors to observe or record lightning.",
    sections: normalizedSections,
    sectionById,
    phenomena: Object.freeze(phenomena),
    records: Object.freeze(records),
    media: Object.freeze(media),
    thunderProfiles: Object.freeze(thunderProfiles),
  });
});
