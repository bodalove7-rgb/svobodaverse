(function (root, factory) {
  const registry = factory();
  if (typeof module === "object" && module.exports) module.exports = registry;
  root.SVOBODAVERSE_CLASSROOM_HISTORY = registry;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sourceStatuses = Object.freeze([
    "source_verified",
    "partially_verified",
    "historically_disputed",
    "tradition_specific",
    "attribution_uncertain",
    "date_approximate",
    "source_to_verify",
  ]);

  const evidenceKinds = Object.freeze([
    "documented_historical_fact",
    "historical_interpretation",
    "traditional_account",
    "retrospective_attribution",
    "unresolved_claim",
    "svobodaverse_reflection",
  ]);

  const depthModel = Object.freeze([
    Object.freeze({ id: "short", label: "Short", status: "available_when_listed" }),
    Object.freeze({ id: "medium", label: "Medium", status: "architecture_only" }),
    Object.freeze({ id: "long", label: "Long", status: "architecture_only" }),
    Object.freeze({ id: "immersive", label: "Immersive", status: "architecture_only" }),
    Object.freeze({ id: "field_depth", label: "Field Depth", status: "architecture_only" }),
  ]);

  const seedRecords = [
    {
      id: "history-microscope",
      subjectId: "microscope",
      title: "History of the Microscope",
      shortTitle: "Microscope",
      recordType: "instrument",
      historicalScope: "Magnifying instruments, optical practice, specimen work, and communities of observation.",
      shortSummary: "This foundation record reserves a source-aware path for tracing how magnifying devices, optical refinements, specimen practices, and communities of observers changed the study of structures too small for unaided sight.",
      relatedChambers: ["scientific-instrumentation-measurement", "biology-chamber", "anatomy-physiology-living-body"],
      relatedObjects: ["Future microscope study instrument"],
    },
    {
      id: "history-geosciences",
      subjectId: "geosciences-earth-systems",
      title: "History of Geosciences",
      shortTitle: "Geosciences",
      recordType: "discipline",
      historicalScope: "Changing explanations of Earth materials, processes, structure, time, and connected systems.",
      shortSummary: "This foundation record reserves a documented path through field observation, mapping, instruments, laboratories, Earth-process theories, and the changing relationships among geology, geophysics, geochemistry, and Earth-system science.",
      relatedChambers: ["geosciences-earth-systems", "geology-mineralogy", "scientific-instrumentation-measurement"],
      relatedObjects: ["LAPIDIS", "Globe"],
    },
    {
      id: "history-anatomy",
      subjectId: "anatomy-physiology-living-body",
      title: "History of Anatomy",
      shortTitle: "Anatomy",
      recordType: "discipline",
      historicalScope: "Body observation, anatomical description, illustration, instruments, institutions, ethics, and cultural contexts.",
      shortSummary: "This foundation record reserves a careful history of body knowledge across distinct cultures, practices, illustrations, dissections, instruments, institutions, and ethical conditions without presenting one tradition as the whole story.",
      relatedChambers: ["anatomy-physiology-living-body", "biology-chamber", "health-beauty-personal-care"],
      relatedObjects: ["HeartStone Body"],
    },
    {
      id: "history-scientific-measurement",
      subjectId: "scientific-instrumentation-measurement",
      title: "History of Scientific Measurement",
      shortTitle: "Scientific Measurement",
      recordType: "method",
      historicalScope: "Standards, units, calibration, instruments, uncertainty, and communities that made comparison possible.",
      shortSummary: "This foundation record reserves a path for studying how measures, standards, calibration practices, instruments, error concepts, and institutions made observations more comparable while continuing to carry limits and uncertainty.",
      relatedChambers: ["scientific-instrumentation-measurement", "mathematics-lab", "physics-lab"],
      relatedObjects: ["Periodic / Matter", "Globe"],
    },
    {
      id: "history-lightning-study",
      subjectId: "lightning-chamber",
      title: "History of Lightning Study",
      shortTitle: "Lightning Study",
      recordType: "phenomenon",
      historicalScope: "Observation, cultural accounts, electrical theories, instruments, detection, safety, and atmospheric science.",
      shortSummary: "This foundation record reserves a source-aware history of how people described lightning, developed competing explanations, connected it to electricity and storms, built ways to observe it, and changed safety understanding.",
      relatedChambers: ["lightning-chamber", "physics-lab", "meteorology-atmospheric-science", "scientific-instrumentation-measurement"],
      relatedObjects: ["Field Lightning visual controller"],
    },
    {
      id: "history-computing",
      subjectId: "computer-science-information",
      title: "History of Computing",
      shortTitle: "Computing",
      recordType: "discipline",
      historicalScope: "Calculation, algorithms, machines, information, software, networks, institutions, and human labor.",
      shortSummary: "This foundation record reserves a broad history of calculation, algorithms, mechanical and electronic machines, information representation, software, networks, institutions, and the people and labor through which computing developed.",
      relatedChambers: ["computer-science-information", "mathematics-lab", "scientific-instrumentation-measurement"],
      relatedObjects: ["Master Index", "Explorer"],
    },
    {
      id: "history-massage-bodywork",
      subjectId: "massage-bodywork-somatic-arts",
      title: "History of Massage and Bodywork",
      shortTitle: "Massage & Bodywork",
      recordType: "practice",
      historicalScope: "Distinct bodywork traditions, teaching lineages, terminology, professionalization, cultural context, and modern evidence boundaries.",
      shortSummary: "This foundation record reserves separate, source-aware histories for massage and bodywork traditions. It will preserve origin and terminology where supported, avoid flattening distinct systems, and distinguish historical use from modern scientific evidence.",
      relatedChambers: ["massage-bodywork-somatic-arts", "anatomy-physiology-living-body", "health-beauty-personal-care"],
      relatedObjects: ["HeartStone Body", "Reflexology", "Holy Oil Room"],
    },
  ];

  const reviewedRecordLayers = Object.freeze({
    "history-lightning-study": Object.freeze({
      timeRange: "Ancient observation to geostationary satellite mapping and present research",
      geographicScope: Object.freeze(["Global", "Source-reviewed examples from Europe, North America, South America, and space-based observation"]),
      culturalContext: Object.freeze(["Tradition-specific cultural histories remain pending reviewed sources and must not be flattened into one universal account."]),
      mediumSummary: "Lightning study grew through observation, debate, electrical experiments, photography, radio detection, atmospheric measurement, satellite sensing, and collaborative storm science. Franklin's proposal and Dalibard's successful 1752 experiment form one documented thread, while modern discovery depends on instrument teams, observing networks, and later reanalysis of preserved data.",
      keyDevelopments: Object.freeze([
        "1752: Thomas-Francois Dalibard carried out the successful Marly-la-Ville experiment based on Franklin's proposed method.",
        "1753: Franklin's Experiments and Observations on Electricity circulated a documented experimental program.",
        "1989: accidental low-light camera evidence opened modern scientific study of sprites.",
        "Modern radio networks, Lightning Mapping Arrays, and geostationary optical sensors reveal lightning at scales unavailable to unaided observation.",
      ]),
      importantInstruments: Object.freeze(["Grounded conductor experiments", "Still and high-speed cameras", "Electric-field instruments", "Radio detection networks", "Lightning Mapping Arrays", "Geostationary Lightning Mapper"]),
      importantPeopleOrCommunities: Object.freeze(["Benjamin Franklin", "Thomas-Francois Dalibard", "Instrument builders", "Storm observers", "Meteorological services", "Satellite and lightning-research teams"]),
      competingAccounts: Object.freeze(["Popular priority stories often compress collaborative and international histories into one inventor narrative."]),
      disputedClaims: Object.freeze(["Cultural and ancient accounts require tradition-specific sources before inclusion.", "Exact priority or first-discovery claims must be tied to the question, evidence type, and surviving record."]),
      modernInterpretation: "Lightning is studied as a multi-scale atmospheric electrical process through complementary instruments. Each sensor records a different signal; models connect those signals without turning one measurement into the whole event.",
      sourceStatus: "partially_verified",
      primarySources: Object.freeze(["Dalibard account in Founders Online, National Archives", "Franklin, Experiments and Observations on Electricity, Library of Congress"]),
      secondarySources: Object.freeze(["NOAA National Severe Storms Laboratory lightning education", "NASA Spritacular", "NOAA GOES-R Geostationary Lightning Mapper", "World Meteorological Organization lightning-record assessment"]),
      lastVerified: "2026-08-01",
      evidenceNotes: "The listed milestones and instruments have reviewed sources in the Lightning Chamber source cabinet. This is a bounded history layer, not a complete global or cultural history.",
      nonInferenceBoundary: "Do not infer a universal origin story, sole inventor, cultural belief, or priority claim. Name the experiment, observer, instrument, date, source, and uncertainty. Separate documented chronology from interpretation.",
      availableDepths: Object.freeze(["short", "medium"]),
      developmentStatus: "lightning_history_v0.2a_partially_verified",
    }),
  });

  const records = seedRecords.map((seed, index) => {
    const reviewed = reviewedRecordLayers[seed.id] || {};
    return Object.freeze({
      ...seed,
      displayOrder: index + 1,
      timeRange: reviewed.timeRange ?? null,
      geographicScope: reviewed.geographicScope ?? Object.freeze([]),
      culturalContext: reviewed.culturalContext ?? Object.freeze([]),
      mediumSummary: reviewed.mediumSummary ?? null,
      longSummary: null,
      immersiveOutline: Object.freeze([]),
      fieldDepthOutline: Object.freeze([]),
      keyDevelopments: reviewed.keyDevelopments ?? Object.freeze([]),
      importantInstruments: reviewed.importantInstruments ?? Object.freeze([]),
      importantPeopleOrCommunities: reviewed.importantPeopleOrCommunities ?? Object.freeze([]),
      competingAccounts: reviewed.competingAccounts ?? Object.freeze([]),
      disputedClaims: reviewed.disputedClaims ?? Object.freeze([]),
      modernInterpretation: reviewed.modernInterpretation ?? null,
      sourceStatus: reviewed.sourceStatus ?? "source_to_verify",
      primarySources: reviewed.primarySources ?? Object.freeze([]),
      secondarySources: reviewed.secondarySources ?? Object.freeze([]),
      lastVerified: reviewed.lastVerified ?? null,
      evidenceNotes: reviewed.evidenceNotes ?? "Foundation orientation only. Dates, attribution, chronology, cultural scope, and source trail await reviewed research.",
      nonInferenceBoundary: reviewed.nonInferenceBoundary ?? "Do not infer dates, priority, people, cultures, quotations, or settled interpretations from this foundation summary. Preserve origin, name the tradition, identify the source, and separate historical use from modern evidence.",
      relatedChambers: Object.freeze(seed.relatedChambers),
      relatedObjects: Object.freeze(seed.relatedObjects),
      availableDepths: reviewed.availableDepths ?? Object.freeze(["short"]),
      developmentStatus: reviewed.developmentStatus ?? "foundation_history_record_awaiting_source_review",
    });
  });

  const requiredFields = Object.freeze([
    "id", "subjectId", "title", "shortTitle", "recordType", "historicalScope", "timeRange",
    "geographicScope", "culturalContext", "shortSummary", "mediumSummary", "longSummary",
    "immersiveOutline", "fieldDepthOutline", "keyDevelopments", "importantInstruments",
    "importantPeopleOrCommunities", "competingAccounts", "disputedClaims", "modernInterpretation",
    "sourceStatus", "primarySources", "secondarySources", "lastVerified", "evidenceNotes",
    "nonInferenceBoundary", "relatedChambers", "relatedObjects", "availableDepths", "developmentStatus",
  ]);

  return Object.freeze({
    version: "0.2.0",
    status: "checkpoint_6_history_foundation_with_lightning_v0.2a",
    canonicalName: "History of Knowledge & Discovery",
    navigationLabel: "History",
    chamberLabel: "History Chamber",
    sourceStatuses,
    evidenceKinds,
    depthModel,
    requiredFields,
    records: Object.freeze(records),
    recordById: Object.freeze(Object.fromEntries(records.map((record) => [record.id, record]))),
    recordsForChamber(chamberId) {
      return records.filter((record) => record.relatedChambers.includes(chamberId));
    },
  });
});
