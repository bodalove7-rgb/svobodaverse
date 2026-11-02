(function (root, factory) {
  const registry = factory();
  if (typeof module === "object" && module.exports) module.exports = registry;
  root.SVOBODAVERSE_SRI_YANTRA_REGISTRY = registry;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const VERSION = "0.3.0";
  const CONSTRUCTION_ID = "type-iii-texample-locked-v0.2a";

  const authorityClasses = Object.freeze([
    Object.freeze({ id: "mathematics", label: "Mathematics", boundary: "Coordinates, intersections, counts, transformations, and diagnostics." }),
    Object.freeze({ id: "historical-evidence", label: "Historical evidence", boundary: "Dated or documented descriptions with a visible source trail." }),
    Object.freeze({ id: "religious-traditional", label: "Religious / traditional", boundary: "A named tradition's interpretation, presented respectfully rather than as scientific proof." }),
    Object.freeze({ id: "svobodaverse-adaptation", label: "Svobodaverse adaptation", boundary: "Boda's Center Stack, White-Fire, Brightfield, Cosmic Clock, or Ascension Spiral crosswalk." }),
    Object.freeze({ id: "personal-reflection", label: "Personal reflection", boundary: "An optional felt-resonance or journaling response belonging to Boda." }),
    Object.freeze({ id: "future-research", label: "Future research", boundary: "A proposal, unresolved mapping, or later-dimensional study that is not established fact." }),
  ]);

  const studyFields = Object.freeze([
    ["bindu", "Bindu / White-Fire Center", "The mathematical center point and a separately labeled Svobodaverse center-stack crosswalk.", "mathematics"],
    ["nine-primary-triangles", "Nine Primary Triangles", "A locked four-up and five-down coordinate specimen with named parent triangles.", "mathematics"],
    ["forty-three-regions", "Forty-Three Derived Regions", "The traditional 14 + 10 + 10 + 8 + 1 teaching count, kept distinct from computational face proof.", "religious-traditional"],
    ["eight-petal-lotus", "Eight-Petal Lotus", "A separately stored outer layer that can be shown or hidden without changing the triangle coordinates.", "religious-traditional"],
    ["sixteen-petal-lotus", "Sixteen-Petal Lotus", "A second separately stored lotus layer surrounding the inner field.", "religious-traditional"],
    ["bhupura-four-gates", "Bhupura & Four Gates", "A three-line square enclosure with four cardinal openings, validated independently from the triangle field.", "religious-traditional"],
    ["construction-mathematics", "Construction Mathematics", "Coordinate normalization, segment intersections, planar faces, tolerances, symmetry, and reproducibility.", "mathematics"],
    ["history-source-trail", "History, Names & Source Trail", "Sourced construction scholarship and traditional-study references remain visibly classified.", "historical-evidence"],
    ["traditional-layers", "Traditional Interpretive Layers", "Named avarana and contemplative interpretations remain tradition, not medical or scientific claims.", "religious-traditional"],
    ["center-stack-crosswalk", "Svobodaverse Center Stack Crosswalk", "A Boda-authored relationship among Bindu, White-Fire Center, First Breath, Cosmic Clock, and Ascension Spiral.", "svobodaverse-adaptation"],
    ["comparative-sacred-geometry", "Comparative Sacred Geometry", "Stars, polygons, Flower of Life, and other forms are preserved for a separate comparison mode.", "future-research"],
    ["geometry-studio-export", "Geometry Studio & Export", "A locked local specimen generator with a dedicated live preview, reversible Brightfield presentation controls, undo and redo, and local SVG, PNG, project-JSON, and palette export.", "mathematics"],
  ].map(([id, title, summary, authorityId], index) => Object.freeze({
    id,
    title,
    summary,
    authorityId,
    displayOrder: index + 1,
  })));

  const fieldReadings = Object.freeze({
    "bindu": Object.freeze({
      lead: "Bindu is the mathematical center of this specimen: one registered point at the shared center line of every protected parent triangle.",
      depth: "Traditional readings give the center contemplative significance. Svobodaverse separately crosswalks it to the White-Fire Center; that relationship is Boda-authored architecture, not a historical construction claim.",
      lookFor: Object.freeze(["One luminous center point", "All nine parent triangles centered on the same vertical axis", "A visible label when the Svobodaverse crosswalk is discussed"]),
      reflection: "Begin at the center, notice what gathers around it, and return without forcing a conclusion.",
      sourceIds: Object.freeze(["chiodo-2021", "boda-motherload-sri-extraction"]),
    }),
    "nine-primary-triangles": Object.freeze({
      lead: "The protected specimen contains exactly nine parent triangles: four upward and five downward. Each is stored as fixed coordinate data rather than redrawn by eye.",
      depth: "Their overlaps create the dense central field. The guided construction reveals the parents sequentially so the viewer can distinguish construction order from the much larger set of visible intersections.",
      lookFor: Object.freeze(["Four cyan upward parents", "Five pink downward parents", "A stable center line shared by every parent"]),
      reflection: "Watch one relationship enter at a time before studying the completed weave.",
      sourceIds: Object.freeze(["chiodo-2021", "texample-type-iii"]),
    }),
    "forty-three-regions": Object.freeze({
      lead: "The Chamber records the traditional teaching count as fourteen, ten, ten, eight, and one central region: forty-three in total.",
      depth: "That inherited count is not presented as the output of this app's current face enumerator. The fixed Type III specimen produces a different literal full-segment subdivision, so computational verification remains on HOLD.",
      lookFor: Object.freeze(["The five-part 14 + 10 + 10 + 8 + 1 count", "A visible HOLD beside the computational diagnostic", "No claim that visual complexity alone proves forty-three faces"]),
      reflection: "Let a traditional teaching count and a mathematical audit remain adjacent without pretending they are identical kinds of evidence.",
      sourceIds: Object.freeze(["chiodo-2021", "texample-type-iii"]),
    }),
    "eight-petal-lotus": Object.freeze({
      lead: "The inner lotus is stored as eight repeated petals arranged evenly around the center. It is a separate presentation layer and does not alter the protected triangle coordinates.",
      depth: "The Chamber labels its contemplative meaning as traditional rather than scientific. Turning the layer off is a visual study action, not a change to the underlying Sri Yantra specimen.",
      lookFor: Object.freeze(["Eight evenly spaced petals", "Independent show or hide control", "Clear separation from the nine parent triangles"]),
      reflection: "Notice the change in rhythm when the eightfold ring enters around the center.",
      sourceIds: Object.freeze(["religions-2016"]),
    }),
    "sixteen-petal-lotus": Object.freeze({
      lead: "The outer lotus adds sixteen evenly spaced petals as its own reversible visual layer.",
      depth: "Its larger count creates a finer circular cadence around the eight-petal ring. The app preserves that visual relationship while keeping traditional interpretation source-labeled.",
      lookFor: Object.freeze(["Sixteen petals outside the eightfold ring", "Independent visibility control", "No movement of the central triangle field"]),
      reflection: "Compare the broader sixteenfold cadence with the quieter eightfold cadence inside it.",
      sourceIds: Object.freeze(["religions-2016"]),
    }),
    "bhupura-four-gates": Object.freeze({
      lead: "Bhupura is rendered here as a three-line square enclosure with openings at the four cardinal directions.",
      depth: "The enclosure is generated independently from the triangular field. This makes the boundary and its entrances inspectable without using them as proof of any spiritual or scientific effect.",
      lookFor: Object.freeze(["Three nested square lines", "Four cardinal openings", "A final-stage return from center to boundary"]),
      reflection: "After studying the center, use the four openings as a deliberate visual return to the surrounding world.",
      sourceIds: Object.freeze(["religions-2016", "british-museum-yantra-1940"]),
    }),
    "construction-mathematics": Object.freeze({
      lead: "The construction engine normalizes a fixed coordinate set, tests triangle identity and area, checks the common center line, and calculates segment intersections.",
      depth: "Its planar-face diagnostic is evidence about this exact coordinate specimen. Reproducibility means another run returns the same coordinates and SVG; it does not guarantee that every historical Sri Yantra follows this model.",
      lookFor: Object.freeze(["Stable coordinate IDs", "Zero degenerate parent triangles", "Byte-stable project JSON and repeatable SVG output"]),
      reflection: "Ask what the program has actually measured before accepting a visual pattern as mathematical proof.",
      sourceIds: Object.freeze(["chiodo-2021", "texample-type-iii", "chiodo-geogebra"]),
    }),
    "history-source-trail": Object.freeze({
      lead: "The source trail separates modern mathematical studies, museum object records, traditional scholarship, and Boda's local architecture.",
      depth: "Museum records demonstrate that yantras also exist as material ritual objects in metal and cloth across different traditions. They provide historical context, not automatic evidence for the age or meaning of this exact Sri Yantra construction.",
      lookFor: Object.freeze(["Author, year, and evidence status on every source", "Direct links for public records", "A local-only label for Svobodaverse working architecture"]),
      reflection: "Follow a source far enough to know what it supports—and what it does not.",
      sourceIds: Object.freeze(["chiodo-2021", "religions-2016", "british-museum-yantra-1940"]),
    }),
    "traditional-layers": Object.freeze({
      lead: "Sri Yantra is also approached as a sacred and contemplative diagram within traditions of Hindu Tantra. Those meanings belong to living religious interpretation, not to a laboratory measurement.",
      depth: "The Chamber therefore presents traditional names and counts respectfully while avoiding medical, diagnostic, or universal scientific claims.",
      lookFor: Object.freeze(["Religious or traditional authority labels", "No medical or physical-effect claims", "Clear separation between interpretation and computed geometry"]),
      reflection: "Receive traditional language as context for study without flattening it into either proof or decoration.",
      sourceIds: Object.freeze(["religions-2016", "british-museum-yantra-1940"]),
    }),
    "center-stack-crosswalk": Object.freeze({
      lead: "Svobodaverse names a working crosswalk from Bindu to White-Fire Center, First Breath, HeartStone context, Cosmic Clock, and the future Ascension Spiral.",
      depth: "This is a local architectural relationship authored for Boda's system. It is intentionally labeled Svobodaverse adaptation so future builders do not mistake it for historical Sri Yantra doctrine.",
      lookFor: Object.freeze(["Bindu and White-Fire named together", "First Breath as the entry action", "Cosmic Clock and Ascension Spiral marked as linked future lenses"]),
      reflection: "Build from one centered breath, then let other Svobodaverse lenses add context without replacing the center.",
      sourceIds: Object.freeze(["boda-motherload-sri-extraction"]),
    }),
    "comparative-sacred-geometry": Object.freeze({
      lead: "Stars, regular polygons, circles, vesica forms, Flower of Life studies, and other geometries are reserved for a separate comparison instrument.",
      depth: "Keeping comparison outside the protected Sri construction prevents attractive but unsupported equivalences. This field remains a research doorway rather than an active generator.",
      lookFor: Object.freeze(["Future-research label", "No comparative shape inserted into the protected specimen", "A separate preflight requirement before activation"]),
      reflection: "Compare forms only after each form has first been allowed to remain itself.",
      sourceIds: Object.freeze(["boda-motherload-sri-extraction"]),
    }),
    "geometry-studio-export": Object.freeze({
      lead: "The local studio changes construction stage, palette, line weight, diagram opacity, lotus form, Bhupura presentation, and Bindu light while preserving the nine protected parent triangles and the exact center point.",
      depth: "Twenty bounded lotus profiles, twelve Brightfield ray centers, reversible effects, and SVG, PNG, project JSON, and palette exports remain local. A file is created only after an explicit button press; the app makes no AI or live API request and uploads nothing.",
      lookFor: Object.freeze(["Twelve guided construction stages", "Twelve Brightfield ray centers", "Twenty bounded lotus profiles", "Local SVG, PNG, project-JSON, and palette actions"]),
      reflection: "Use export as a deliberate return: preserve the specimen you actually reviewed, not an unseen background state.",
      sourceIds: Object.freeze(["texample-type-iii", "boda-motherload-sri-extraction"]),
    }),
  });

  const constructionStages = Object.freeze([
    ["bindu", "Begin at Bindu", "One centered point establishes the common reference for every later layer.", [], ["bindu"]],
    ["triangle-d1", "Place D1", "The first downward parent establishes the broad upper-to-lower field.", ["D1"], ["bindu", "primary"]],
    ["triangle-u1", "Add U1", "The first upward parent begins the interpenetrating weave.", ["D1", "U1"], ["bindu", "primary"]],
    ["triangle-u3", "Add U3", "A second upward parent introduces a smaller centered relationship.", ["D1", "U1", "U3"], ["bindu", "primary"]],
    ["triangle-u2", "Add U2", "The third upward parent deepens the inner construction without moving the center.", ["D1", "U1", "U3", "U2"], ["bindu", "primary"]],
    ["triangle-d3", "Add D3", "A second downward parent crosses the growing upward sequence.", ["D1", "U1", "U3", "U2", "D3"], ["bindu", "primary"]],
    ["triangle-d2", "Add D2", "The third downward parent extends the intersecting field.", ["D1", "U1", "U3", "U2", "D3", "D2"], ["bindu", "primary"]],
    ["triangle-u4", "Add U4", "The fourth and final upward parent completes the four-up family.", ["D1", "U1", "U3", "U2", "D3", "D2", "U4"], ["bindu", "primary"]],
    ["triangle-d4", "Add D4", "The fourth downward parent concentrates the central lattice.", ["D1", "U1", "U3", "U2", "D3", "D2", "U4", "D4"], ["bindu", "primary"]],
    ["triangle-d5", "Complete the nine parents", "The fifth downward parent completes the protected four-up and five-down coordinate specimen.", ["D1", "U1", "U3", "U2", "D3", "D2", "U4", "D4", "D5"], ["bindu", "primary"]],
    ["lotus-rings", "Open the circular field", "Eight petals, sixteen petals, and three rings enter as independent presentation layers.", ["D1", "U1", "U3", "U2", "D3", "D2", "U4", "D4", "D5"], ["bindu", "primary", "lotus8", "lotus16", "circles"]],
    ["bhupura-return", "Complete the enclosure and return", "The three-line Bhupura and four gates complete the bounded visual specimen.", ["D1", "U1", "U3", "U2", "D3", "D2", "U4", "D4", "D5"], ["bindu", "primary", "lotus8", "lotus16", "circles", "bhupura"]],
  ].map(([id, title, explanation, triangleIds, layerIds], index) => Object.freeze({
    id,
    title,
    explanation,
    triangleIds: Object.freeze(triangleIds),
    layerIds: Object.freeze(layerIds),
    displayOrder: index + 1,
  })));

  const sources = Object.freeze([
    Object.freeze({
      id: "chiodo-2021",
      title: "On the construction of the Sri Yantra",
      author: "Alessandro Chiodo",
      year: 2021,
      authorityId: "mathematics",
      status: "peer-reviewed-open-access",
      url: "https://doi.org/10.5802/crmath.163",
      use: "Construction difficulty, mathematical framing, and a straightedge-and-compass solution related to an Apollonius problem.",
    }),
    Object.freeze({
      id: "texample-type-iii",
      title: "Sri Yantra — Type III coordinate construction",
      author: "TeXample community example",
      year: 2013,
      authorityId: "mathematics",
      status: "computational-reference-not-peer-reviewed",
      url: "https://texample.net/sri-yantra/",
      use: "The fixed nine-triangle coordinate specimen retained by the V0.3A Dynamic Studio; topology remains independently audited here.",
    }),
    Object.freeze({
      id: "religions-2016",
      title: "A Cognitive Approach to Tantric Language",
      author: "Aleksandar Uskokov",
      year: 2016,
      authorityId: "historical-evidence",
      status: "peer-reviewed-open-access",
      url: "https://doi.org/10.3390/rel7120139",
      use: "Academic context for yantra as a geometric semiotic and contemplative form; not a mathematical construction proof.",
    }),
    Object.freeze({
      id: "boda-motherload-sri-extraction",
      title: "Boda Motherload sacred-geometry extraction",
      author: "Boda / Svobodaverse working corpus",
      year: 2026,
      authorityId: "svobodaverse-adaptation",
      status: "local-working-architecture-not-external-proof",
      url: null,
      use: "Center Stack, White-Fire, Brightfield, Cosmic Clock, and Ascension Spiral relationship planning.",
    }),
    Object.freeze({
      id: "chiodo-geogebra",
      title: "Complete Sri Yantra construction activity",
      author: "Alessandro Chiodo / GeoGebra",
      year: 2021,
      authorityId: "mathematics",
      status: "author-linked-interactive-supplement",
      url: "https://www.geogebra.org/m/zdvxtdvv",
      use: "Interactive supplement linked by the peer-reviewed construction paper; it is contextual reference, not this app's runtime engine.",
    }),
    Object.freeze({
      id: "british-museum-yantra-1940",
      title: "Bronze lotus-form yantra",
      author: "The British Museum",
      year: 1940,
      authorityId: "historical-evidence",
      status: "museum-collection-record-object-18th-century",
      url: "https://www.britishmuseum.org/collection/object/A_1940-0716-329",
      use: "Material-history example of an eighteenth-century Indian yantra; included as broader yantra context, not as proof for this exact Sri Yantra construction.",
    }),
  ]);

  // Factual coordinate data reproduced from the selected Type III computational reference.
  // Each row is [leftX, baseY, apexY, rightX, direction]. Source space is 300 x 300.
  const primaryTriangles = Object.freeze([
    ["D1", 53.65669559977147, 123.20508075688774, 250, 246.34330440022853, "down"],
    ["U1", 52.984011026495736, 174.24660560764943, 50, 247.01598897350425, "up"],
    ["U3", 98.71823312733801, 220.03828947357886, 123.20508075688774, 201.281766872662, "up"],
    ["U2", 78.26467997914015, 197.92315674002487, 78.10499177949904, 221.73532002085986, "up"],
    ["D3", 90.4856922951427, 78.10499177949904, 160.66014976539617, 209.51430770485734, "down"],
    ["D2", 80.98384838952128, 103.12199145016105, 220.03828947357886, 219.0161516104787, "down"],
    ["U4", 114.9488500600036, 160.66014976539617, 103.12199145016105, 185.0511499399964, "up"],
    ["D4", 116.35142605010424, 134.30757626706648, 197.92315674002487, 183.64857394989576, "down"],
    ["D5", 124.61190803072795, 144.79777263138968, 174.24660560764943, 175.38809196927207, "down"],
  ].map(([id, leftX, baseY, apexY, rightX, direction]) => Object.freeze({ id, leftX, baseY, apexY, rightX, direction })));

  const traditionalRegionTeachingCount = Object.freeze([
    Object.freeze({ ring: "outer-fourteen", count: 14 }),
    Object.freeze({ ring: "outer-ten", count: 10 }),
    Object.freeze({ ring: "inner-ten", count: 10 }),
    Object.freeze({ ring: "inner-eight", count: 8 }),
    Object.freeze({ ring: "central-one", count: 1 }),
  ]);

  const layers = Object.freeze([
    Object.freeze({ id: "primary", label: "Nine primary triangles", locked: true, defaultVisible: true }),
    Object.freeze({ id: "lotus8", label: "Eight-petal lotus", locked: false, defaultVisible: true }),
    Object.freeze({ id: "lotus16", label: "Sixteen-petal lotus", locked: false, defaultVisible: true }),
    Object.freeze({ id: "circles", label: "Three rings", locked: false, defaultVisible: true }),
    Object.freeze({ id: "bhupura", label: "Bhupura & gates", locked: false, defaultVisible: true }),
    Object.freeze({ id: "bindu", label: "Bindu", locked: false, defaultVisible: true }),
    Object.freeze({ id: "guides", label: "Construction guides", locked: false, defaultVisible: false }),
  ]);

  return Object.freeze({
    version: VERSION,
    canonicalName: "Sri Yantra & Sacred Geometry Chamber",
    status: "v0.3a_dynamic_studio",
    constructionStandard: Object.freeze({
      id: CONSTRUCTION_ID,
      label: "Type III fixed-coordinate specimen",
      sourceId: "texample-type-iii",
      canvas: Object.freeze({ width: 300, height: 300, centerX: 150, centerY: 150 }),
      geometryEditing: "locked",
      topologyStatus: "hold_pending_independent_43_region_polygon_validation",
    }),
    authorityClasses,
    studyFields,
    fieldReadings,
    constructionStages,
    sources,
    primaryTriangles,
    layers,
    traditionalRegionTeachingCount,
    traditionalRegionTotal: traditionalRegionTeachingCount.reduce((sum, item) => sum + item.count, 0),
    boundaries: Object.freeze({
      knowledge: "Mathematics, historical evidence, religious or traditional interpretation, Svobodaverse adaptation, personal reflection, and future research remain visibly distinct.",
      construction: "The nine-triangle coordinate specimen and exact Bindu center are reproducible and protected from geometry edits. Bindu visibility, size, and light are reversible presentation controls only. The literal planar subdivision is diagnostic evidence, not an automatic proof of the traditional forty-three-region count; individual 43-region coloring remains on HOLD pending verified face enumeration.",
      action: "All generation and export happens locally after an explicit action. No AI, account, microphone, upload, live API, or external runtime is used.",
      future: "Free-angle editing, comparative forms, Sri Meru, and 4D/5D models remain parked behind separate preflights.",
    }),
  });
});
