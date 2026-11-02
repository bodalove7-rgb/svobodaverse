(function (root, factory) {
  const registry = factory();
  if (typeof module === "object" && module.exports) module.exports = registry;
  root.SVOBODAVERSE_CLASSROOM = registry;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const VERSION = "0.3.0";
  const VISIBILITY = Object.freeze({
    CHAMBER: "visible_foundation_chamber",
    PATHWAY: "visible_future_pathway",
    SEED: "preserved_emerging_seed",
  });
  const ROUTE_STATUS = Object.freeze({
    PENDING: "registered_pending_shell",
    READABLE: "unrouted_readable",
    PLACEHOLDER: "placeholder_card_no_route",
  });

  const familyDefinitions = [
    ["foundations-computation", "Foundations & Computation", "Logic, mathematics, computation, and measurement."],
    ["matter-energy-materials", "Matter, Energy & Materials", "Physical law, chemistry, materials, and transformation."],
    ["earth-ocean-atmosphere", "Earth, Ocean & Atmosphere", "The coupled systems of Earth and its environments."],
    ["life-living-systems", "Life & Living Systems", "Organisms, ecology, plants, and biological relation."],
    ["body-health-personal-care", "Body, Health & Personal Care", "Embodied learning with explicit educational and safety boundaries."],
    ["sky-time-cosmos", "Sky, Time & Cosmos", "Astronomical scale, observation, time, and cosmology."],
    ["shared-learning", "Shared Learning", "History, evidence, discovery, and the connective classroom field."],
  ];

  const families = familyDefinitions.map(([id, name, summary], index) => Object.freeze({
    id,
    name,
    summary,
    displayOrder: index + 1,
  }));

  const chamberDefinitions = [
    ["mathematics-lab", "Mathematics Lab", "Mathematics", "foundations-computation", "Patterns, quantities, structures, and careful reasoning.", "mathematics"],
    ["computer-science-information", "Computer Science & Information", "Computer Science", "foundations-computation", "Computation, information, algorithms, and responsible digital systems.", "computer-science"],
    ["scientific-instrumentation-measurement", "Scientific Instrumentation & Measurement", "Instrumentation", "foundations-computation", "How observations become measurements, records, uncertainty, and evidence.", "instrumentation"],
    ["physics-lab", "Physics Lab", "Physics", "matter-energy-materials", "Motion, energy, fields, waves, matter, and physical scale.", "physics"],
    ["chemistry-lab", "Chemistry Lab", "Chemistry", "matter-energy-materials", "Composition, bonding, reaction, and chemical change.", "chemistry"],
    ["food-chemistry", "Food Chemistry", "Food Chemistry", "matter-energy-materials", "Food as material, chemistry, preparation, and lived practice.", "food-chemistry"],
    ["materials-science", "Materials Science", "Materials", "matter-energy-materials", "Structure, properties, processing, and uses of materials.", "materials"],
    ["lightning-chamber", "Lightning Chamber", "Lightning", "matter-energy-materials", "Atmospheric electricity studied across physics, weather, Earth, and history.", "lightning"],
    ["geosciences-earth-systems", "Geosciences & Earth Systems", "Geosciences", "earth-ocean-atmosphere", "Earth as an interacting system of rock, water, air, life, and time.", "geosciences"],
    ["geology-mineralogy", "Geology & Mineralogy", "Geology", "earth-ocean-atmosphere", "Rocks, minerals, landscapes, deep time, and field observation.", "geology"],
    ["soil-science", "Soil Science", "Soils", "earth-ocean-atmosphere", "Soil formation, properties, ecosystems, and human stewardship.", "soil-science"],
    ["oceanography", "Oceanography", "Oceanography", "earth-ocean-atmosphere", "Ocean water, circulation, seafloor, climate, and marine systems.", "oceanography"],
    ["meteorology-atmospheric-science", "Meteorology & Atmospheric Science", "Meteorology", "earth-ocean-atmosphere", "Weather, climate, atmospheric motion, observation, and uncertainty.", "meteorology"],
    ["biology-chamber", "Biology Chamber", "Biology", "life-living-systems", "Life from cells and inheritance to organisms and systems.", "biology"],
    ["ecology-living-systems", "Ecology & Living Systems", "Ecology", "life-living-systems", "Relationships among organisms, habitats, resources, and change.", "ecology"],
    ["plant-realm", "Plant Realm", "Plants", "life-living-systems", "Botany, plant form, ecology, chemistry, use, and safety.", "plants"],
    ["anatomy-physiology-living-body", "Anatomy, Physiology & the Living Body", "Living Body", "body-health-personal-care", "Body structure and function presented as educational study.", "living-body"],
    ["health-beauty-personal-care", "Health, Beauty & Personal Care", "Personal Care", "body-health-personal-care", "Health literacy and personal care without diagnosis or treatment claims.", "personal-care"],
    ["massage-bodywork-somatic-arts", "Massage, Bodywork & Somatic Arts", "Somatic Arts", "body-health-personal-care", "Bodywork traditions, anatomy, practice boundaries, and reflective embodiment.", "somatic-arts"],
    ["astronomy-observatory", "Astronomy Observatory", "Astronomy", "sky-time-cosmos", "The observable sky, celestial systems, cosmic scale, and time.", "astronomy"],
    ["history-knowledge-discovery", "History, Knowledge & Discovery", "History", "shared-learning", "How knowledge developed, changed, traveled, and remains open to review.", "history"],
    ["resonance-chamber", "Brightfield Resonance Chamber", "Resonance", "matter-energy-materials", "Sound, vibration, acoustics, harmonics, and resonance held in a luminous, measurable, breath-centered field.", "resonance-cyan", "active_tone_lab_planned_extensions"],
    ["sri-yantra-room", "Sri Yantra & Sacred Geometry Chamber", "Sacred Geometry", "shared-learning", "Sri Yantra as the primary form: a sourced twelvefold foundation, guided construction sequence, deep study readings, locked nine-triangle specimen, a reversible twelve-ray Brightfield Dynamic Studio, and deterministic local export.", "yantra-gold", "v0.3a_active_dynamic_studio"],
  ];

  const safetyForFamily = {
    "body-health-personal-care": "Educational reflection only; no diagnosis, treatment, emergency guidance, or replacement for licensed care.",
    "life-living-systems": "Educational use; distinguish observation, interpretation, cultural knowledge, and verified evidence.",
    "matter-energy-materials": "Educational use; experiments require appropriate supervision, equipment, and chemical or electrical safety.",
    "earth-ocean-atmosphere": "Educational use; field activities require weather, terrain, wildlife, and location-specific safety.",
    "sky-time-cosmos": "Educational use; never observe the Sun without certified solar-viewing protection.",
    "foundations-computation": "Educational use; preserve uncertainty, provenance, privacy, and reproducibility.",
    "shared-learning": "Separate documented evidence, interpretation, tradition, memory, and unresolved questions.",
  };

  const visualKeys = [
    "cyan-logic", "blue-computation", "white-measurement", "electric-blue", "gold-chemistry",
    "amber-food", "silver-material", "violet-lightning", "earth-blue", "mineral-cyan",
    "soil-umber", "ocean-blue", "sky-cyan", "living-green", "ecology-teal", "plant-green",
    "body-rose", "care-gold", "somatic-violet", "cosmic-indigo", "archive-white",
    "resonance-cyan", "yantra-gold",
  ];

  const pathways = [];
  function addPathway(parentChamberId, name, visibility = VISIBILITY.PATHWAY) {
    const id = name.toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    pathways.push(Object.freeze({
      id: `pathway-${id}`,
      name,
      parentChamberId,
      visibility,
      developmentStatus: "preserved_for_later_depth",
      routeStatus: ROUTE_STATUS.READABLE,
      route: null,
      displayBehavior: "readable_non_clickable_name",
    }));
  }

  [
    ["mathematics-lab", ["Functions & Graphing", "Geometry & Symmetry", "Unit Circle & Trigonometry", "Scientific Scale", "History of Mathematics"]],
    ["computer-science-information", ["Algorithms & Data", "Information Science", "Responsible Computing", "Quantum Computing", "Computational Nanoscience"]],
    ["scientific-instrumentation-measurement", ["Measurement Uncertainty", "Sensors & Calibration", "Imaging & Spectroscopy", "Nanoelectronics", "Nanophotonics", "Nanofabrication", "Nanomechanics", "Nanofluidics", "Nanosensors"]],
    ["physics-lab", ["Motion & Kinematics", "Energy & Momentum", "Waves, Sound & Light", "Heat & Phase Change", "Electricity & Magnetism", "Gravity & Orbital Scale", "Material & Mineral Physics", "Measurement, Significant Figures & Uncertainty", "Quantum Physics", "Quantum Mechanics", "Nanophysics"]],
    ["chemistry-lab", ["Atomic Structure", "Bonding & Reaction", "Analytical Chemistry", "Nanochemistry"]],
    ["food-chemistry", ["Water, Heat & Phase", "Proteins, Fats & Carbohydrates", "Fermentation", "Flavor & Aroma Chemistry", "Food Safety Literacy"]],
    ["materials-science", ["Metals & Alloys", "Ceramics & Glass", "Polymers", "Composites", "Nanoscience & Nanotechnology", "Nanomaterials", "Quantum Nanoscience"]],
    ["lightning-chamber", ["Lightning Overview", "Charge Separation", "Flash Anatomy", "Lightning Families", "Upper-Atmosphere Events", "Color & Appearance", "Thunder", "Observation & Detection", "Fulgurites & Lightning Geology", "History of Lightning Knowledge", "Safety & Arizona Monsoons", "Extremes & Frontiers"]],
    ["geosciences-earth-systems", ["Petrology", "Sedimentology", "Stratigraphy", "Geomorphology", "Geophysics", "Geochemistry", "Structural Geology", "Volcanology", "Seismology", "Hydrogeology", "Paleontology", "Planetary Geoscience"]],
    ["geology-mineralogy", ["Mineral Identification", "Crystallography", "Rock Cycle", "Field Geology", "Gemology"]],
    ["soil-science", ["Soil Formation", "Soil Chemistry", "Soil Biology", "Hydrology & Erosion", "Land Stewardship"]],
    ["oceanography", ["Physical Oceanography", "Chemical Oceanography", "Marine Geology", "Biological Oceanography", "Ocean-Climate Coupling"]],
    ["meteorology-atmospheric-science", ["Weather Observation", "Clouds & Precipitation", "Atmospheric Dynamics", "Climate Systems", "Forecast Uncertainty"]],
    ["biology-chamber", ["Cell Biology", "Genetics", "Microbiology", "Evolution", "Nanobiology", "Bio-Nanotechnology"]],
    ["ecology-living-systems", ["Population Ecology", "Community Ecology", "Ecosystems", "Conservation", "Environmental Nanoscience", "Nanotoxicology"]],
    ["plant-realm", ["Botany", "Taxonomy", "Habitat", "Plant Anatomy", "Plant Chemistry", "Traditional Uses & Evidence", "Safety & Image Rights"]],
    ["anatomy-physiology-living-body", ["Cells & Tissues", "Organ Systems", "Movement & Structure", "Cardiopulmonary Foundations"]],
    ["health-beauty-personal-care", ["Health Literacy", "Nursing & Healthcare", "Clinical Sciences", "Cardiovascular & Cardiopulmonary Care", "Nanomedicine - Educational and Non-Clinical"]],
    ["massage-bodywork-somatic-arts", ["Massage Foundations", "Bodywork Traditions", "Somatic Awareness", "Scope, Consent & Safety"]],
    ["astronomy-observatory", ["Solar System", "Stars & Stellar Evolution", "Galaxies", "Observational Astronomy", "Quantum Reality, Space-Time & Cosmology", "Future Directions & Emerging Frontiers"]],
    ["history-knowledge-discovery", ["History of Science", "History of Medicine", "History of Technology", "Sources & Historiography", "Knowledge Across Cultures"]],
    ["resonance-chamber", ["Vibration & Motion", "Frequency & Pitch", "Amplitude & Loudness", "Waveforms & Timbre", "Harmonics & Overtones", "Resonance & Standing Waves", "Interference & Beat Frequencies", "Architectural Acoustics", "Hearing & Psychoacoustics", "Instruments, Materials & Wind Chimes", "Sound Recording & Visualization", "Safety, History & Frontiers"]],
    ["sri-yantra-room", ["Bindu / White-Fire Center", "Nine Primary Triangles", "Forty-Three Derived Regions", "Eight-Petal Lotus", "Sixteen-Petal Lotus", "Bhupura & Four Gates", "Construction Mathematics", "History, Names & Source Trail", "Traditional Interpretive Layers", "Svobodaverse Center Stack Crosswalk", "Comparative Sacred Geometry", "Geometry Studio & Export"]],
  ].forEach(([parent, names]) => names.forEach((name) => addPathway(parent, name)));

  const relationshipSeeds = [
    ["rel-math-computation", "mathematics-lab", "computer-science-information", "method_bridge", "Mathematical structures support algorithms, models, and computation."],
    ["rel-math-physics", "mathematics-lab", "physics-lab", "method_bridge", "Mathematics provides languages for physical models and measurement."],
    ["rel-instrumentation-physics", "scientific-instrumentation-measurement", "physics-lab", "measurement_bridge", "Physical observations depend on instruments, calibration, and uncertainty."],
    ["rel-instrumentation-chemistry", "scientific-instrumentation-measurement", "chemistry-lab", "measurement_bridge", "Chemical evidence is strengthened by controlled measurement and analysis."],
    ["rel-instrumentation-earth", "scientific-instrumentation-measurement", "geosciences-earth-systems", "measurement_bridge", "Earth-system study uses field, laboratory, remote, and computational instruments."],
    ["rel-instrumentation-body", "scientific-instrumentation-measurement", "anatomy-physiology-living-body", "measurement_bridge", "Body measurements require provenance, calibration, and careful limits."],
    ["rel-physics-chemistry", "physics-lab", "chemistry-lab", "matter_energy_bridge", "Physical principles and chemical behavior meet across matter and energy."],
    ["rel-physics-lightning", "physics-lab", "lightning-chamber", "field_bridge", "Lightning connects electricity, plasma, energy transfer, and measurement."],
    ["rel-weather-lightning", "meteorology-atmospheric-science", "lightning-chamber", "earth_system_bridge", "Storm structure and atmospheric electricity jointly shape lightning."],
    ["rel-materials-chemistry", "materials-science", "chemistry-lab", "material_bridge", "Composition and bonding help explain material structure and properties."],
    ["rel-materials-geology", "materials-science", "geology-mineralogy", "material_bridge", "Natural minerals and engineered materials share structure-property questions."],
    ["rel-food-chemistry", "food-chemistry", "chemistry-lab", "applied_bridge", "Food transformation is a familiar setting for chemical processes."],
    ["rel-earth-geology", "geosciences-earth-systems", "geology-mineralogy", "earth_system_bridge", "Geology and mineralogy provide material records within the wider Earth system."],
    ["rel-earth-soil", "geosciences-earth-systems", "soil-science", "earth_system_bridge", "Rock, weathering, water, organisms, and time participate in soil formation."],
    ["rel-earth-ocean", "geosciences-earth-systems", "oceanography", "earth_system_bridge", "Oceans exchange material and energy with atmosphere, crust, and life."],
    ["rel-earth-weather", "geosciences-earth-systems", "meteorology-atmospheric-science", "earth_system_bridge", "Atmosphere, surface, water, and climate operate as coupled systems."],
    ["rel-ocean-weather", "oceanography", "meteorology-atmospheric-science", "climate_bridge", "Ocean-atmosphere exchanges are central to weather and climate."],
    ["rel-soil-ecology", "soil-science", "ecology-living-systems", "living_earth_bridge", "Soils are both Earth materials and living ecological habitats."],
    ["rel-biology-ecology", "biology-chamber", "ecology-living-systems", "scale_bridge", "Biological processes extend from organisms into ecological relationships."],
    ["rel-biology-plants", "biology-chamber", "plant-realm", "life_bridge", "Plant study draws on cellular, genetic, organismal, and evolutionary biology."],
    ["rel-plants-ecology", "plant-realm", "ecology-living-systems", "habitat_bridge", "Plants participate in food webs, habitats, climate, and nutrient cycles."],
    ["rel-biology-body", "biology-chamber", "anatomy-physiology-living-body", "body_bridge", "Human anatomy and physiology are specialized studies within biology."],
    ["rel-body-care", "anatomy-physiology-living-body", "health-beauty-personal-care", "health_literacy_bridge", "Body knowledge can support careful health literacy without diagnosis."],
    ["rel-body-somatic", "anatomy-physiology-living-body", "massage-bodywork-somatic-arts", "embodiment_bridge", "Anatomy and physiology provide context for bounded somatic study."],
    ["rel-astronomy-physics", "astronomy-observatory", "physics-lab", "cosmic_scale_bridge", "Astronomy applies physical observation and models at celestial scales."],
    ["rel-astronomy-instrumentation", "astronomy-observatory", "scientific-instrumentation-measurement", "observation_bridge", "Astronomical knowledge depends on instruments, signals, and measurement limits."],
  ];

  chamberDefinitions.forEach(([id], index) => {
    if (id !== "history-knowledge-discovery") {
      relationshipSeeds.push([
        `rel-history-${id}`,
        "history-knowledge-discovery",
        id,
        "history_crosslink",
        "The History lens records how this field's questions, methods, evidence, and institutions developed.",
      ]);
    }
  });

  const relationships = relationshipSeeds.map(([relationshipId, sourceChamberId, targetChamberId, relationshipType, summary], index) => Object.freeze({
    relationshipId,
    sourceChamberId,
    targetChamberId,
    relationshipType,
    summary,
    evidenceStatus: "foundation_relationship_to_source",
    directionality: "bidirectional",
    displayPriority: index + 1,
    developmentStatus: "foundation_registered",
  }));

  const relationshipIdsByChamber = new Map(chamberDefinitions.map(([id]) => [id, []]));
  relationships.forEach((relationship) => {
    relationshipIdsByChamber.get(relationship.sourceChamberId).push(relationship.relationshipId);
    relationshipIdsByChamber.get(relationship.targetChamberId).push(relationship.relationshipId);
  });

  const chamberGuideIds = {
    "geosciences-earth-systems": ["how-does-the-globe-work", "what-is-lapidis"],
    "geology-mineralogy": ["what-is-lapidis", "how-does-the-globe-work"],
    "anatomy-physiology-living-body": ["what-is-heartstone-body", "what-is-first-breath"],
    "massage-bodywork-somatic-arts": ["what-is-heartstone-body", "what-is-first-breath"],
    "history-knowledge-discovery": ["what-is-heartfield-atlas"],
  };

  const chambers = chamberDefinitions.map(([id, name, shortTitle, family, summary, visualKey, developmentStatus = "foundation_registered"], index) => Object.freeze({
    id,
    name,
    shortTitle,
    family,
    parentId: family,
    visibility: VISIBILITY.CHAMBER,
    displayOrder: index + 1,
    developmentStatus,
    routeStatus: developmentStatus === "placeholder_card_only" ? ROUTE_STATUS.PLACEHOLDER : ROUTE_STATUS.PENDING,
    summary,
    deeperOrientation: "Begin with a clear overview, then open evidence, relationships, history, instruments, and future pathways without implying unsupported certainty.",
    futureStudyPathways: pathways.filter((pathway) => pathway.parentChamberId === id).map((pathway) => pathway.id),
    futureInstruments: id === "scientific-instrumentation-measurement"
      ? ["instrument-calibration-ledger", "instrument-image-cabinet", "measurement-uncertainty-card"]
      : id === "resonance-chamber"
        ? ["tone-resonance-lab", "wind-chime-studio"]
        : id === "sri-yantra-room"
          ? ["sri-yantra-locked-construction-lab"]
        : developmentStatus === "placeholder_card_only"
          ? []
          : ["shared-instrumentation-registry"],
    connections: relationshipIdsByChamber.get(id),
    historyRecordIds: [`history-${family}`],
    guideArticleIds: ["what-is-sacred-scientific-classroom", ...(chamberGuideIds[id] || [])],
    evidenceBoundary: "Show sourced fact, interpretation, tradition, personal reflection, and unresolved question as distinct kinds of knowledge.",
    safetyBoundary: safetyForFamily[family],
    visualKey: visualKeys[index],
    route: developmentStatus === "placeholder_card_only" ? null : `classroom/${id}`,
  }));

  const chamberById = Object.freeze(Object.fromEntries(chambers.map((item) => [item.id, item])));
  const pathwayById = Object.freeze(Object.fromEntries(pathways.map((item) => [item.id, item])));
  const relationshipById = Object.freeze(Object.fromEntries(relationships.map((item) => [item.relationshipId, item])));

  return Object.freeze({
    version: VERSION,
    canonicalName: "Svobodäverse Sacred Scientific Classroom",
    status: "resonance_active_with_sri_yantra_v0.3a_dynamic_studio",
    counts: Object.freeze({
      families: families.length,
      chambers: chambers.length,
      pathways: pathways.length,
      relationships: relationships.length,
    }),
    visibility: VISIBILITY,
    routeStatus: ROUTE_STATUS,
    schemas: Object.freeze({
      chamber: Object.freeze(["id", "name", "shortTitle", "family", "parentId", "visibility", "displayOrder", "developmentStatus", "routeStatus", "summary", "deeperOrientation", "futureStudyPathways", "futureInstruments", "connections", "historyRecordIds", "guideArticleIds", "evidenceBoundary", "safetyBoundary", "visualKey", "route"]),
      relationship: Object.freeze(["relationshipId", "sourceChamberId", "targetChamberId", "relationshipType", "summary", "evidenceStatus", "directionality", "displayPriority", "developmentStatus"]),
    }),
    families: Object.freeze(families),
    chambers: Object.freeze(chambers),
    pathways: Object.freeze(pathways),
    relationships: Object.freeze(relationships),
    chamberById,
    pathwayById,
    relationshipById,
    getChamber(id) { return chamberById[id] || null; },
    getPathwaysForChamber(id) { return pathways.filter((item) => item.parentChamberId === id); },
    getRelationshipsForChamber(id) {
      return relationships.filter((item) => item.sourceChamberId === id || item.targetChamberId === id);
    },
  });
});
