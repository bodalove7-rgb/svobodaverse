(function () {
  "use strict";

  window.ATLAS_SOURCE_REGISTRY = {
    version: "1.0.0-grounding",
    updated: "2026-06-18",
    purpose: "Define the authorities, evidence boundaries, and verification requirements used when expanding the HeartStone Atlas.",
    statuses: {
      institution_identified: "The appropriate authority or source family is known, but an exact edition, page, record, or URL has not yet been attached.",
      source_selected: "An exact source has been selected and recorded, but the relevant claim has not yet been checked against it.",
      claim_verified: "The claim has been checked against the attached source and its wording remains within that source's scope.",
      traditional_source: "The source documents a traditional teaching or correspondence without being presented as biomedical proof.",
      reflective_source: "The passage is explicitly authored reflection, poetic synthesis, or personal practice language rather than an external factual claim.",
      retired: "The source or claim has been replaced, contradicted, or removed from active use while remaining in the history ledger."
    },
    claimRules: [
      {
        layer: "mineral_fact",
        requirement: "Use an authoritative mineralogical record for accepted name, formula, crystal system, hardness, cleavage, luster, and type-locality wording.",
        minimumSourceFamilies: ["mineral-nomenclature", "mineral-reference-data"]
      },
      {
        layer: "scientific_evidence",
        requirement: "Use a primary scientific source, authoritative database, standards body, or high-quality evidence synthesis appropriate to the exact claim.",
        minimumSourceFamilies: ["earth-science", "biomedical-evidence", "chemical-reference"]
      },
      {
        layer: "traditional_tcm",
        requirement: "Identify the traditional or educational source. Use modern location standards for point placement, and do not translate traditional function into biomedical proof.",
        minimumSourceFamilies: ["traditional-east-asian-medicine", "acupuncture-location-standard"]
      },
      {
        layer: "bodywork_reflexology",
        requirement: "Separate professional map tradition, practitioner observation, and clinical evidence. Never convert point sensitivity into diagnosis.",
        minimumSourceFamilies: ["reflexology-tradition", "biomedical-evidence"]
      },
      {
        layer: "traditional_crystal",
        requirement: "Name the crystal-tradition source or author and label the material as tradition, lore, or contemplative practice.",
        minimumSourceFamilies: ["crystal-tradition"]
      },
      {
        layer: "spiritual_tradition",
        requirement: "Identify the tradition, text, teacher, or lineage. Remember the teaching's own category without presenting it as laboratory evidence.",
        minimumSourceFamilies: ["spiritual-primary-source"]
      },
      {
        layer: "speculative_bridge",
        requirement: "Keep inference language visible. The bridge may compare patterns but may not claim causation, treatment, or scientific consensus.",
        minimumSourceFamilies: []
      },
      {
        layer: "personal_reflection",
        requirement: "Clearly identify the passage as a prompt, observation, or authored reflection. No external citation is required unless a factual claim is added.",
        minimumSourceFamilies: []
      },
      {
        layer: "source_to_verify",
        requirement: "Use this status as a visible promise of later verification, not as evidence that verification has already occurred.",
        minimumSourceFamilies: []
      }
    ],
    sourceFamilies: [
      {
        id: "mineral-nomenclature",
        domain: "Mineralogy",
        authority: "International mineral nomenclature and classification authority",
        intendedUse: ["accepted mineral names", "approved species status", "ideal formulas", "nomenclature changes"],
        candidateInstitution: "International Mineralogical Association, Commission on New Minerals, Nomenclature and Classification",
        status: "institution_identified",
        exactSource: ""
      },
      {
        id: "mineral-reference-data",
        domain: "Mineralogy and crystallography",
        authority: "Curated mineral data and spectroscopy reference",
        intendedUse: ["physical properties", "crystal system", "spectra", "reference descriptions", "type-locality review"],
        candidateInstitution: "RRUFF Project and Handbook of Mineralogy resources",
        status: "institution_identified",
        exactSource: ""
      },
      {
        id: "earth-science",
        domain: "Geology and mineral resources",
        authority: "Government geological survey, peer-reviewed geological publication, or primary locality study",
        intendedUse: ["deposit geology", "host rock", "paragenesis", "resource context", "regional geology"],
        candidateInstitution: "United States Geological Survey and relevant state geological surveys",
        status: "institution_identified",
        exactSource: ""
      },
      {
        id: "gemology-reference",
        domain: "Gemology",
        authority: "Recognized gemological laboratory or educational institute",
        intendedUse: ["gem identification", "treatments", "durability", "care", "optical properties"],
        candidateInstitution: "Gemological Institute of America and comparable laboratory references",
        status: "institution_identified",
        exactSource: ""
      },
      {
        id: "chemical-reference",
        domain: "Chemistry and essential-oil constituents",
        authority: "Government chemical database or primary analytical chemistry source",
        intendedUse: ["compound identity", "molecular formula", "spectra", "physical chemistry", "constituent verification"],
        candidateInstitution: "NIST Chemistry WebBook, PubChem, and primary GC-MS literature",
        status: "institution_identified",
        exactSource: ""
      },
      {
        id: "aromatherapy-safety",
        domain: "Essential-oil safety",
        authority: "Current professional safety standard, toxicology reference, or evidence-based monograph",
        intendedUse: ["dermal limits", "phototoxicity", "contraindications", "oxidation risk", "storage"],
        candidateInstitution: "IFRA standards and source-specific toxicology literature",
        status: "institution_identified",
        exactSource: ""
      },
      {
        id: "traditional-east-asian-medicine",
        domain: "Traditional East Asian medicine",
        authority: "Primary classical text, respected scholarly translation, or clearly identified traditional teaching source",
        intendedUse: ["channel theory", "Five Phases", "traditional functions", "spirit and emotion correspondences"],
        candidateInstitution: "Classical texts and selected scholarly translations",
        status: "institution_identified",
        exactSource: ""
      },
      {
        id: "acupuncture-location-standard",
        domain: "Acupuncture point location",
        authority: "International or national point-location standard",
        intendedUse: ["standard point names", "codes", "anatomical location language", "meridian assignment"],
        candidateInstitution: "World Health Organization standard point-location publications",
        status: "institution_identified",
        exactSource: ""
      },
      {
        id: "reflexology-tradition",
        domain: "Reflexology",
        authority: "Identified professional map lineage, educational standard, or historical reference",
        intendedUse: ["foot maps", "hand maps", "zone conventions", "professional terminology", "historical context"],
        candidateInstitution: "Source lineage to be selected with Boda's practitioner input",
        status: "institution_identified",
        exactSource: ""
      },
      {
        id: "biomedical-evidence",
        domain: "Health evidence",
        authority: "Peer-reviewed primary research, systematic review, clinical guideline, or government evidence summary",
        intendedUse: ["health outcomes", "physiology", "risk", "clinical uncertainty", "evidence limitations"],
        candidateInstitution: "Peer-reviewed literature and appropriate government health evidence resources",
        status: "institution_identified",
        exactSource: ""
      },
      {
        id: "crystal-tradition",
        domain: "Crystal tradition and modern metaphysical literature",
        authority: "Named author, edition, school, or documented tradition",
        intendedUse: ["traditional meanings", "modern crystal lore", "historical attribution", "contemplative practices"],
        candidateInstitution: "Authors and editions to be selected entry by entry",
        status: "institution_identified",
        exactSource: ""
      },
      {
        id: "spiritual-primary-source",
        domain: "Spiritual and sacred traditions",
        authority: "Primary text, official publication, or clearly named lineage source",
        intendedUse: ["teachings", "practices", "symbolic systems", "attributed quotations", "historical context"],
        candidateInstitution: "Tradition-specific source selected for each claim",
        status: "institution_identified",
        exactSource: ""
      }
    ]
  };
})();
