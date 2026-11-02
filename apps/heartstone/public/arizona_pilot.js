(function () {
  "use strict";

  window.ARIZONA_12_PROTOCOL = {
    id: "arizona-twelve-pilot",
    version: "1.0.0",
    title: "The Arizona Twelve Pilot",
    subtitle: "Twelve minerals, twelve gates, one hundred forty-four research cells.",
    equation: "12 minerals x 12 gates = 144 research cells",
    purpose: "Choose twelve Arizona minerals by felt resonance, geological breadth, and educational value, then develop every mineral through the same visible research discipline.",
    selectionPrinciples: [
      "Boda felt-resonance",
      "Arizona locality specificity",
      "Geological formation diversity",
      "Mineral-class balance",
      "Crystal-system diversity",
      "Color-spectrum breadth",
      "Field and locality story",
      "Gem, lapidary, or specimen significance",
      "Safety and care literacy",
      "Visual palette potential",
      "Correspondence potential",
      "Desire to study and live with the mineral"
    ],
    gates: [
      { id: "identity", number: 1, name: "Identity & Nomenclature", question: "What is it, what is it called, and how securely is that identity established?", layer: "mineral_fact" },
      { id: "chemistry", number: 2, name: "Chemistry", question: "What elements, substitutions, and compositional variations make this mineral itself?", layer: "mineral_fact" },
      { id: "crystal-architecture", number: 3, name: "Crystal Architecture", question: "How does its internal order appear through crystal system, symmetry, habit, and structure?", layer: "mineral_fact" },
      { id: "physical-gemology", number: 4, name: "Physical & Gemological Properties", question: "How does it behave under observation, handling, testing, cutting, and light?", layer: "scientific_evidence" },
      { id: "formation", number: 5, name: "Formation & Paragenesis", question: "Through what geological processes, host rocks, and mineral companions did it form?", layer: "scientific_evidence" },
      { id: "arizona-ground", number: 6, name: "Arizona Ground", question: "Which Arizona mine, district, county, formation, or collecting story gives this specimen local ground?", layer: "source_to_verify" },
      { id: "specimen-spectrum", number: 7, name: "Specimen Spectrum", question: "How does it travel from host rock through low-grade, fine, museum-grade, and Beyond-Belief expression?", layer: "personal_reflection" },
      { id: "safety-care", number: 8, name: "Safety & Care", question: "What handling, dust, toxicity, stability, cleaning, and storage knowledge protects both person and specimen?", layer: "scientific_evidence" },
      { id: "traditional-correspondence", number: 9, name: "Traditional Correspondence", question: "What TCM, crystal-tradition, elemental, or spiritual associations belong to clearly named traditions?", layer: "traditional_crystal" },
      { id: "evidence", number: 10, name: "Scientific Evidence", question: "Which claims have direct support, which are provisional, and which still need a source?", layer: "scientific_evidence" },
      { id: "sacred-bridge", number: 11, name: "Sacred-Scientific Bridge", question: "What careful, explicitly speculative bridge can join material fact and symbolic meaning without confusing them?", layer: "speculative_bridge" },
      { id: "integration", number: 12, name: "Personal Integration", question: "What observation, practice, journal prompt, or field exercise allows this mineral to become lived knowledge?", layer: "personal_reflection" }
    ]
  };
})();
