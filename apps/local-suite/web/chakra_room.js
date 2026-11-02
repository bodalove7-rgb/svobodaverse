(function () {
  "use strict";

  const evidenceLabels = [
    "traditional_yoga",
    "tantric_source_to_verify",
    "modern_yoga",
    "western_esoteric",
    "svobodaverse_reflective_mapping",
    "scientific_boundary",
    "correspondence_pending",
    "personal_reflection"
  ];

  const futureLinkSystems = [
    "minerals",
    "oils",
    "body zones",
    "colors",
    "sounds",
    "emotions",
    "5-Elements",
    "meridians",
    "144 Heart-Field",
    "First Breath states"
  ];

  const pendingLinks = (chakraId) => futureLinkSystems.map((system) => ({
    system,
    status: "correspondence_pending",
    note: `${system} links for ${chakraId} remain parked until a dedicated source-labeled correspondence packet approves them.`
  }));

  const block = (label, evidenceLabel, text) => ({ label, evidenceLabel, text });
  const labeledValue = (value, evidenceLabel, note) => ({ value, evidenceLabel, note });

  window.CHAKRA_ROOM_SOURCE_MAP = {
    version: "0.1",
    title: "Chakra Room",
    subtitle: "Seven Gates Source Map",
    status: "source_map_foundation",
    lastReviewedDate: "2026-07-02",
    boundary:
      "The Chakra Room is a source-labeled correspondence chamber for personal study and reflection. It is not diagnosis, medical guidance, or body-use instruction.",
    sourceLabels: evidenceLabels,
    visualSeed: {
      title: "Seven Gates of the Living Column",
      description:
        "A vertical white-fire column with seven jewel-toned gates. The visual language should feel Svobodaverse-aligned: radiant, readable, source-labeled, and not generic yoga-app styling.",
      evidenceLabel: "svobodaverse_reflective_mapping"
    },
    bodyOverlayParking: {
      id: "heartstone-body-chakra-overlay-v0-1",
      status: "parked",
      note:
        "The HeartStone Body chakra overlay remains parked until Chakra Room profiles, sources, and boundary language are stable."
    },
    sourceRegistry: [
      block(
        "Seven-gate seed boundary",
        "scientific_boundary",
        "V0.1 stores a structured study map. It does not claim that chakra models are anatomical structures or clinical measures."
      ),
      block(
        "Traditional naming layer",
        "tantric_source_to_verify",
        "Sanskrit names and seed syllables are included as common teaching terms to be source-checked by lineage or text before being treated as authoritative."
      ),
      block(
        "Modern chakra color layer",
        "modern_yoga",
        "The familiar rainbow color sequence is treated as a modern teaching convention, not a universal ancient rule."
      ),
      block(
        "Western esoteric layer",
        "western_esoteric",
        "Western correspondence systems may be added later as separate source-labeled material rather than merged into one undifferentiated truth layer."
      ),
      block(
        "Svobodaverse reflection layer",
        "svobodaverse_reflective_mapping",
        "Svobodaverse language is a reflective study lens for Boda's atlas work. It is kept separate from source-grounded historical or scientific statements."
      )
    ],
    profiles: [
      {
        id: "root",
        number: 1,
        commonName: "Root",
        sanskritName: "Muladhara",
        meaning: "Root support, ground, and the felt right to be here.",
        bodyZoneSymbolic: "Base of the body and standing foundation, described symbolically rather than anatomically.",
        colorTradition: [labeledValue("Red", "modern_yoga", "Common modern seven-chakra color sequence.")],
        elementTradition: [labeledValue("Earth", "traditional_yoga", "Widely taught elemental association; source lineage to verify later.")],
        soundOrSeedSyllable: [labeledValue("Lam", "tantric_source_to_verify", "Common seed syllable; lineage/source verification pending.")],
        coreThemes: ["ground", "belonging", "stability", "presence"],
        shadowThemes: ["unsteadiness", "scarcity feeling", "disconnection from ground"],
        svobodaverseReflection:
          "Root is the gate where the living field agrees to stand somewhere. It asks the atlas to land before it expands.",
        correspondencesPending: pendingLinks("Root"),
        sourceBlocks: [
          block("Identity layer", "traditional_yoga", "Root is the first gate in the common seven-chakra teaching map."),
          block("Color layer", "modern_yoga", "Red is used here as a modern teaching color, not a universal historical fact."),
          block("Boundary layer", "scientific_boundary", "Root is not presented as a measurable body structure in this atlas."),
          block("Reflection layer", "personal_reflection", "What helps me feel safely present before I build?")
        ],
        boundaryNote: "Root correspondences are study symbols, not medical or survival advice.",
        reflectionPrompt: "Where does my field need simple ground before movement?"
      },
      {
        id: "sacral",
        number: 2,
        commonName: "Sacral",
        sanskritName: "Svadhisthana",
        meaning: "Creative water, feeling, exchange, and the right to flow.",
        bodyZoneSymbolic: "Lower belly and creative basin as a symbolic study zone.",
        colorTradition: [labeledValue("Orange", "modern_yoga", "Common modern seven-chakra color sequence.")],
        elementTradition: [labeledValue("Water", "traditional_yoga", "Widely taught elemental association; source lineage to verify later.")],
        soundOrSeedSyllable: [labeledValue("Vam", "tantric_source_to_verify", "Common seed syllable; lineage/source verification pending.")],
        coreThemes: ["flow", "feeling", "creative exchange", "relationship with change"],
        shadowThemes: ["stagnation", "overwhelm", "difficulty receiving pleasure"],
        svobodaverseReflection:
          "Sacral is the gate where the field learns to move without losing itself. It is the water between form and feeling.",
        correspondencesPending: pendingLinks("Sacral"),
        sourceBlocks: [
          block("Identity layer", "traditional_yoga", "Sacral is the second gate in the common seven-chakra teaching map."),
          block("Element layer", "traditional_yoga", "Water is recorded as a traditional teaching association pending source refinement."),
          block("Boundary layer", "scientific_boundary", "Sacral is used as symbolic correspondence language, not clinical body mapping."),
          block("Reflection layer", "personal_reflection", "What wants to move gently instead of being forced?")
        ],
        boundaryNote: "Sacral correspondences are study symbols, not emotional diagnosis.",
        reflectionPrompt: "Where can flow return without flooding the field?"
      },
      {
        id: "solar-plexus",
        number: 3,
        commonName: "Solar Plexus",
        sanskritName: "Manipura",
        meaning: "Inner fire, directed action, clarity, and the right use of power.",
        bodyZoneSymbolic: "Midline fire center and will-gate, described symbolically.",
        colorTradition: [labeledValue("Yellow", "modern_yoga", "Common modern seven-chakra color sequence.")],
        elementTradition: [labeledValue("Fire", "traditional_yoga", "Widely taught elemental association; source lineage to verify later.")],
        soundOrSeedSyllable: [labeledValue("Ram", "tantric_source_to_verify", "Common seed syllable; lineage/source verification pending.")],
        coreThemes: ["will", "discernment", "action", "self-direction"],
        shadowThemes: ["scattered force", "collapse of will", "force without center"],
        svobodaverseReflection:
          "Solar Plexus is the gate where power learns to become precise. It asks action to arise from center rather than pressure.",
        correspondencesPending: pendingLinks("Solar Plexus"),
        sourceBlocks: [
          block("Identity layer", "traditional_yoga", "Solar Plexus is the third gate in the common seven-chakra teaching map."),
          block("Color layer", "modern_yoga", "Yellow is treated as a modern teaching color."),
          block("Boundary layer", "scientific_boundary", "This gate does not create body-function claims."),
          block("Reflection layer", "personal_reflection", "What is the one action that carries true voltage?")
        ],
        boundaryNote: "Solar Plexus correspondences are reflective study language, not performance pressure.",
        reflectionPrompt: "What action is strong because it is centered?"
      },
      {
        id: "heart",
        number: 4,
        commonName: "Heart",
        sanskritName: "Anahata",
        meaning: "Living center, relational field, coherence, and the bridge between above and below.",
        bodyZoneSymbolic: "Center chest and relational field as symbolic territory.",
        colorTradition: [
          labeledValue("Green", "modern_yoga", "Common modern seven-chakra color sequence."),
          labeledValue("Rose / white-fire", "svobodaverse_reflective_mapping", "Svobodaverse heart-field visual resonance.")
        ],
        elementTradition: [labeledValue("Air", "traditional_yoga", "Widely taught elemental association; source lineage to verify later.")],
        soundOrSeedSyllable: [labeledValue("Yam", "tantric_source_to_verify", "Common seed syllable; lineage/source verification pending.")],
        coreThemes: ["relationship", "coherence", "compassion", "integration"],
        shadowThemes: ["closing", "overextension", "loss of center in relation"],
        svobodaverseReflection:
          "Heart is the White-Fire crossing point. It is where the atlas stops being a map and starts becoming a living field.",
        correspondencesPending: pendingLinks("Heart"),
        sourceBlocks: [
          block("Identity layer", "traditional_yoga", "Heart is the fourth gate in the common seven-chakra teaching map."),
          block("Bridge layer", "western_esoteric", "Heart-as-bridge language appears in many modern esoteric and contemplative systems and needs source separation later."),
          block("Boundary layer", "scientific_boundary", "Heart-field language is reflective unless separately supported by a cited scientific source."),
          block("Reflection layer", "personal_reflection", "Where is the center asking to stay open without losing boundary?")
        ],
        boundaryNote: "Heart correspondences are symbolic field language, not physical health claims.",
        reflectionPrompt: "What relationship needs both warmth and center?"
      },
      {
        id: "throat",
        number: 5,
        commonName: "Throat",
        sanskritName: "Vishuddha",
        meaning: "Voice, truth, refinement, and the right timing of expression.",
        bodyZoneSymbolic: "Throat and voice gate as symbolic study territory.",
        colorTradition: [labeledValue("Blue", "modern_yoga", "Common modern seven-chakra color sequence.")],
        elementTradition: [labeledValue("Ether / space", "traditional_yoga", "Widely taught elemental association; source lineage to verify later.")],
        soundOrSeedSyllable: [labeledValue("Ham", "tantric_source_to_verify", "Common seed syllable; lineage/source verification pending.")],
        coreThemes: ["truth", "voice", "listening", "refinement"],
        shadowThemes: ["withholding", "noise", "speech without listening"],
        svobodaverseReflection:
          "Throat is the gate where inner knowing becomes transmissible. It asks the field to speak only what can stay aligned after it is heard.",
        correspondencesPending: pendingLinks("Throat"),
        sourceBlocks: [
          block("Identity layer", "traditional_yoga", "Throat is the fifth gate in the common seven-chakra teaching map."),
          block("Sound layer", "tantric_source_to_verify", "Seed syllable and sound correspondences require source checking before expansion."),
          block("Boundary layer", "scientific_boundary", "Voice symbolism is not used as a claim about physical throat conditions or communication difficulties."),
          block("Reflection layer", "personal_reflection", "What truth can be spoken simply?")
        ],
        boundaryNote: "Throat correspondences are symbolic expression tools, not medical throat guidance.",
        reflectionPrompt: "What wants to be said only because it is true?"
      },
      {
        id: "third-eye",
        number: 6,
        commonName: "Third Eye",
        sanskritName: "Ajna",
        meaning: "Inner sight, synthesis, pattern recognition, and disciplined imagination.",
        bodyZoneSymbolic: "Brow and inner-seeing gate as symbolic study territory.",
        colorTradition: [labeledValue("Indigo", "modern_yoga", "Common modern seven-chakra color sequence.")],
        elementTradition: [labeledValue("Light / mind-field", "western_esoteric", "Modern/esoteric interpretive layer; not treated as traditional fact here.")],
        soundOrSeedSyllable: [labeledValue("Om / Aum", "tantric_source_to_verify", "Common teaching sound; source verification pending.")],
        coreThemes: ["vision", "pattern", "discernment", "imagination"],
        shadowThemes: ["confusion", "projection", "pattern without grounding"],
        svobodaverseReflection:
          "Third Eye is the gate where the atlas sees the pattern without forcing the pattern. It turns complexity into navigable light.",
        correspondencesPending: pendingLinks("Third Eye"),
        sourceBlocks: [
          block("Identity layer", "traditional_yoga", "Third Eye is the sixth gate in the common seven-chakra teaching map."),
          block("Esoteric layer", "western_esoteric", "Vision and inner-sight language is separated from source-grounded claims."),
          block("Boundary layer", "scientific_boundary", "This gate is not presented as a laboratory or sensory measurement."),
          block("Reflection layer", "personal_reflection", "What pattern is clear only when I stop forcing it?")
        ],
        boundaryNote: "Third Eye correspondences are contemplative study language, not sensory or neurological claims.",
        reflectionPrompt: "What does the whole pattern show when I soften my grip?"
      },
      {
        id: "crown",
        number: 7,
        commonName: "Crown",
        sanskritName: "Sahasrara",
        meaning: "Opening, devotion, unity, and the mystery above the mapped field.",
        bodyZoneSymbolic: "Crown and upper opening as symbolic study territory.",
        colorTradition: [
          labeledValue("Violet", "modern_yoga", "Common modern seven-chakra color sequence."),
          labeledValue("White / clear light", "western_esoteric", "Common esoteric teaching color; source separation pending.")
        ],
        elementTradition: [labeledValue("Beyond element / source field", "western_esoteric", "Reflective/esoteric layer; not flattened into traditional fact.")],
        soundOrSeedSyllable: [labeledValue("Silence / Om", "tantric_source_to_verify", "Common teaching association; source verification pending.")],
        coreThemes: ["opening", "devotion", "unity", "mystery"],
        shadowThemes: ["disembodiment", "abstraction", "light without ground"],
        svobodaverseReflection:
          "Crown is the gate where the map remembers it is not the whole field. It opens upward while asking Root to stay present.",
        correspondencesPending: pendingLinks("Crown"),
        sourceBlocks: [
          block("Identity layer", "traditional_yoga", "Crown is the seventh gate in the common seven-chakra teaching map."),
          block("Color layer", "modern_yoga", "Violet/white color language is treated as a modern or esoteric teaching convention."),
          block("Boundary layer", "scientific_boundary", "Crown is not represented as a measurable body structure or clinical state."),
          block("Reflection layer", "personal_reflection", "What mystery can I honor without turning it into a claim?")
        ],
        boundaryNote: "Crown correspondences are contemplative symbols, not claims about spiritual rank or health.",
        reflectionPrompt: "Where can I let the mystery remain luminous and unforced?"
      }
    ]
  };
})();
