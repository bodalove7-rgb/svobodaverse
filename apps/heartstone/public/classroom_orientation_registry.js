(function (root, factory) {
  const registry = factory();
  if (typeof module === "object" && module.exports) module.exports = registry;
  root.SVOBODAVERSE_CLASSROOM_ORIENTATIONS = registry;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const definitions = [
    {
      chamberId: "geosciences-earth-systems",
      studyFocus: ["Earth materials and cycles", "Geophysics and geochemistry", "Surface processes", "Sedimentology and petrology", "Coupled Earth systems"],
      firstQuestions: ["What evidence records an Earth process?", "At what spatial and temporal scale is the system being studied?", "Which observations are direct, inferred, modeled, or still uncertain?"],
      instrumentIdeas: ["Field notebook and locality record", "Rock, mineral, and sediment observations", "Maps, sections, sensors, and remote imagery"],
      svobodaverseConnections: ["LAPIDIS", "Globe", "Arizona Room", "Scientific Instrumentation & Measurement"],
      historyRecordId: "history-geosciences",
    },
    {
      chamberId: "anatomy-physiology-living-body",
      studyFocus: ["Anatomical structure", "Physiological function", "Movement and support", "Cardiovascular and cardiopulmonary foundations", "Relationships among body systems"],
      firstQuestions: ["Which structure or system is being studied?", "What is known about normal function and variation?", "Where does educational study end and licensed clinical care begin?"],
      instrumentIdeas: ["Layered anatomy viewer", "System relationship map", "Movement and palpation study notes"],
      svobodaverseConnections: ["HeartStone Body", "Meridians", "Reflexology", "Massage, Bodywork & Somatic Arts"],
      historyRecordId: "history-anatomy",
    },
    {
      chamberId: "scientific-instrumentation-measurement",
      studyFocus: ["Observation and measurement", "Calibration and uncertainty", "Imaging and spectroscopy", "Sensors and records", "Reproducibility and provenance"],
      firstQuestions: ["What does the instrument directly measure?", "How was it calibrated?", "What uncertainty, resolution, and interpretation separate signal from conclusion?"],
      instrumentIdeas: ["Measurement uncertainty card", "Calibration ledger", "Image and spectrum cabinet"],
      svobodaverseConnections: ["LAPIDIS Spectroscopy", "Periodic / Matter", "Globe", "Every Classroom chamber"],
      historyRecordId: "history-scientific-measurement",
    },
    {
      chamberId: "lightning-chamber",
      studyFocus: ["Atmospheric charge separation and flash anatomy", "Lightning families, color, and appearance", "Sprites, jets, ELVES, and storm-linked high-energy events", "Thunder physics and local sound exploration", "Observation, detection, safety, fulgurites, records, and documented histories"],
      firstQuestions: ["What conditions permit charge separation and discharge?", "Which part of a lightning event is directly observed?", "How do instruments and models extend human perception?", "How does lightning become thunder, light, radio signal, and geological evidence?"],
      instrumentIdeas: ["Twelvefold Lightning Atlas", "Thunder & Electrical Sound Studio", "Resonance Orb", "Detection-method comparison", "Fulgurite microscopy cabinet"],
      svobodaverseConnections: ["Physics Lab", "Meteorology & Atmospheric Science", "Scientific Instrumentation & Measurement", "Geology & Mineralogy", "History of Knowledge & Discovery", "Field Lightning"],
      historyRecordId: "history-lightning-study",
    },
    {
      chamberId: "computer-science-information",
      studyFocus: ["Algorithms and data", "Information representation", "Software and systems", "Responsible computing", "Computational and quantum futures"],
      firstQuestions: ["What problem is being represented?", "What assumptions enter the data and algorithm?", "How can behavior be tested, reproduced, and explained?"],
      instrumentIdeas: ["Algorithm trace", "Data provenance card", "System relationship diagram"],
      svobodaverseConnections: ["Master Index", "Explorer", "Scientific Instrumentation & Measurement", "Svobodäverse Guide"],
      historyRecordId: "history-computing",
    },
    {
      chamberId: "massage-bodywork-somatic-arts",
      studyFocus: ["Massage and bodywork traditions", "Reflexology and somatic awareness", "Myofascial and craniosacral study", "Tui na, qi gong, and tai chi contexts", "Consent, scope, and safety"],
      firstQuestions: ["Which tradition, technique, or educational lens is being named?", "What source and scope support the description?", "How are personal experience and clinical claims kept distinct?"],
      instrumentIdeas: ["Technique-family map", "Consent and scope card", "Body-region learning links"],
      svobodaverseConnections: ["HeartStone Body", "Reflexology", "Holy Oil Room", "Anatomy, Physiology & the Living Body"],
      historyRecordId: "history-massage-bodywork",
    },
  ];

  // 0.31: subject-specific foundations for all 23 active rooms. Preserve established history links.
  for(const room of ((typeof window!=='undefined'?window:globalThis).SVO_CLASSROOM_FOUNDATIONS_DATA?.rooms||[])){
    const existing=definitions.find(d=>d.chamberId===room.id);
    const fields={studyFocus:room.studyFocus,firstQuestions:[room.learningQuestion,'Which observations, assumptions and sources support this study?'],instrumentIdeas:room.futureTools.map(t=>t.title+' · proposed'),whatThisStudies:room.whatThisStudies};
    if(existing)Object.assign(existing,fields);else definitions.push({chamberId:room.id,...fields});
  }
  const orientations = definitions.map((definition, index) => Object.freeze({
    ...definition,
    id: `orientation-${definition.chamberId}`,
    displayOrder: index + 1,
    developmentStatus: "deeper_foundation_orientation",
    evidenceStatus: "educational_structure_ready_sources_expand_later",
  }));

  return Object.freeze({
    version: "0.31.0",
    status: "all_23_reviewed_foundations_with_preliminary_tools",
    orientations: Object.freeze(orientations),
    orientationByChamberId: Object.freeze(Object.fromEntries(orientations.map((item) => [item.chamberId, item]))),
  });
});
