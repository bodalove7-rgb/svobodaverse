(function buildOilProfiles() {
  const atlas = window.ATLAS_DATA;
  if (!atlas?.holyOilRoom || atlas.holyOilRoom.profiles) return;

  const rows = [
    ["Bergamot", "Citrus bergamia", "Peel", "Bright citrus, floral, lightly bitter", "Limonene, linalyl acetate, linalool", "Cold-pressed bergamot may be phototoxic unless it is bergapten-free/FCF. Avoid ingestion; use only properly diluted external preparations and a current safety reference."],
    ["Lemon", "Citrus limon", "Peel", "Clear citrus, sparkling, sharp", "Limonene, beta-pinene, gamma-terpinene", "Cold-pressed lemon may be phototoxic. Oxidized citrus oils can increase skin sensitization risk; store cool and tightly closed."],
    ["Cypress", "Cupressus sempervirens", "Leaf and twig", "Dry evergreen, resinous, clean", "Alpha-pinene, delta-3-carene, cedrol varies", "Avoid ingestion and undiluted skin use. Composition varies by source; confirm pregnancy, respiratory, allergy, and medication considerations with a qualified professional."],
    ["Rosemary", "Salvia rosmarinus", "Leaf and flowering top", "Herbal, camphoraceous, penetrating", "Chemotype-dependent; 1,8-cineole, camphor, alpha-pinene", "Chemotype matters. Avoid ingestion and undiluted use; seek professional guidance for children, pregnancy, seizure history, respiratory sensitivity, or medication concerns."],
    ["Chamomile", "Chamaemelum nobile reference seed", "Flower", "Soft apple, herbaceous, sweet", "Esters including angelates; composition depends on species", "The common name covers different species. Confirm botanical identity and allergy risk, especially for people sensitive to Asteraceae plants."],
    ["Rose", "Rosa damascena reference seed", "Petal", "Deep floral, honeyed, green", "Citronellol, geraniol, nerol; extraction changes profile", "Rose oil and absolutes differ. Avoid ingestion and undiluted use; verify extraction method, authenticity, allergies, pregnancy, and medication considerations."],
    ["Neroli", "Citrus aurantium var. amara", "Flower", "Floral citrus, green, luminous", "Linalool, linalyl acetate, limonene", "Avoid ingestion and undiluted use. Check citrus allergy and oxidation; floral oil is distinct from bitter-orange peel oil."],
    ["Ylang Ylang", "Cananga odorata", "Flower", "Dense floral, sweet, balsamic", "Germacrene D, linalool, benzyl acetate; fraction dependent", "Can be sensitizing or overwhelming for some people. Use low concentrations, good ventilation, and a current professional safety reference."],
    ["Lavender", "Lavandula angustifolia", "Flowering top", "Floral herb, soft, fresh", "Linalool, linalyl acetate", "Avoid ingestion and undiluted use. Oxidized oil may increase sensitization; verify species because spike lavender and lavandin differ chemically."],
    ["Jasmine", "Jasminum grandiflorum reference absolute", "Flower", "Rich floral, indolic, warm", "Benzyl acetate, linalool, indole; extraction dependent", "Often an absolute rather than steam-distilled oil. Use low dilution, verify solvent/extraction information, and check individual sensitivity."],
    ["Ginger", "Zingiber officinale", "Rhizome", "Warm spice, citrus-wood, earthy", "Zingiberene, beta-sesquiphellandrene", "Avoid ingestion and undiluted use. Skin sensitivity and medication considerations require a current professional reference."],
    ["Fennel", "Foeniculum vulgare", "Seed", "Sweet anise, herbal", "Trans-anethole, fenchone, estragole varies", "Use only with qualified guidance. Avoid casual use in pregnancy, with young children, or where hormone-sensitive, seizure, or medication concerns exist."],
    ["Cardamom", "Elettaria cardamomum", "Seed", "Fresh spice, citrus, sweet", "1,8-cineole, alpha-terpinyl acetate", "Avoid ingestion and undiluted use. Confirm respiratory sensitivity, child safety, pregnancy, and medication considerations."],
    ["Frankincense", "Boswellia species reference seed", "Resin", "Resinous, citrus-wood, meditative", "Alpha-pinene and other monoterpenes; species dependent", "Botanical species and extraction matter. Avoid ingestion and undiluted use; verify allergies, oxidation, and professional-use constraints."],
    ["Vetiver", "Chrysopogon zizanioides", "Root", "Deep earth, smoke, woody sweetness", "Vetivones, khusimol, sesquiterpenes", "Viscous and chemically complex. Avoid ingestion and undiluted use; use modest aromatic amounts and verify individual sensitivity."],
    ["Eucalyptus", "Eucalyptus globulus reference seed", "Leaf", "Clear, camphoraceous, cooling", "1,8-cineole, alpha-pinene", "Concentrated cineole-rich oils require special caution around young children and people with respiratory sensitivity. Never ingest; use qualified guidance."],
    ["Tea Tree", "Melaleuca alternifolia", "Leaf", "Medicinal, terpene-rich, fresh", "Terpinen-4-ol, gamma-terpinene, alpha-terpinene", "Oxidized tea tree oil is more sensitizing. Avoid ingestion and undiluted use; store tightly closed, cool, and away from light."],
    ["Peppermint", "Mentha x piperita", "Leaf", "Menthol, sharp, cooling", "Menthol, menthone", "Concentrated menthol-rich oil requires caution around infants and young children and near the face. Avoid ingestion and undiluted use; seek qualified guidance."],
    ["Thyme", "Thymus vulgaris", "Leaf and flowering top", "Hot herb, phenolic or fresh depending on chemotype", "Chemotype-dependent; thymol, carvacrol, linalool, geraniol", "Chemotype is essential. Phenolic types can be strongly irritating; do not use casually on skin or internally. Professional formulation guidance is required."],
    ["Benzoin", "Styrax benzoin reference resinoid", "Resin", "Vanilla-like, balsamic, warm", "Benzoic acid derivatives, vanillin; extraction dependent", "Usually a resinoid or tincture rather than a simple essential oil. Check solvent, dilution, allergy, and sensitization information."],
    ["Cedarwood", "Cedrus atlantica reference seed", "Wood", "Dry wood, soft smoke, balsamic", "Himachalenes, atlantones", "Cedarwood common names cover multiple genera and chemistries. Confirm botanical identity; avoid ingestion and undiluted use."],
    ["Clary Sage", "Salvia sclarea", "Flowering top", "Herbal floral, tea-like, soft amber", "Linalyl acetate, linalool, sclareol varies", "Avoid ingestion and undiluted use. Verify pregnancy, hormone-sensitive, sedation, alcohol, and medication considerations with a qualified professional."],
    ["Clove", "Syzygium aromaticum", "Bud", "Hot spice, sweet phenolic", "Eugenol, eugenyl acetate, beta-caryophyllene", "Clove bud oil can irritate skin and mucosa and has important medication/bleeding considerations. Professional low-dilution guidance is required."],
    ["Juniper", "Juniperus communis", "Berry and branch", "Crisp evergreen, gin-like, woody", "Alpha-pinene, sabinene, myrcene", "Avoid ingestion and undiluted use. Verify botanical part, kidney concerns, pregnancy, allergies, and medication considerations with a qualified professional."]
  ];

  const mistByOil = new Map();
  atlas.holyOilRoom.elementMists.forEach((mist) => mist.oils.forEach((oil) => {
    if (!mistByOil.has(oil)) mistByOil.set(oil, []);
    mistByOil.get(oil).push(mist);
  }));

  const safetySources = [
    {
      sourceName: "National Association for Holistic Aromatherapy - Safety Information",
      sourceUrl: "https://naha.org/explore-aromatherapy/safety",
      sourceType: "association_guidance",
      evidenceStatus: "source_anchored",
      note: "General aromatherapy safety boundary reference for dilution, dermal response, vulnerable groups, photosensitizers, and internal-use cautions."
    },
    {
      sourceName: "IFRA Standards Library",
      sourceUrl: "https://ifrafragrance.org/standards-library",
      sourceType: "ifra_standard",
      evidenceStatus: "source_to_verify",
      note: "Fragrance ingredient standards library for future constituent-specific review; not yet audited oil-by-oil in HeartStone."
    },
    {
      sourceName: "Tisserand Institute safety resources",
      sourceUrl: "https://tisserandinstitute.org/",
      sourceType: "professional_safety_reference",
      evidenceStatus: "source_to_verify",
      note: "Professional essential-oil safety source family to verify during later oil-by-oil anchoring."
    }
  ];

  function extractionFor(name, plantPart) {
    if (["Bergamot", "Lemon"].includes(name)) return "Cold expression / peel pressing reference seed";
    if (name === "Jasmine") return "Solvent extraction / absolute reference seed";
    if (name === "Benzoin") return "Solvent extraction / resinoid reference seed";
    if (plantPart === "Resin") return "Steam distillation or resin extraction reference seed; verify species and material";
    return "Steam distillation reference seed";
  }

  function phototoxicityFor(name) {
    if (name === "Bergamot") return "Cold-pressed bergamot may be phototoxic unless bergapten-free/FCF; source-anchor the exact material before any practical use.";
    if (name === "Lemon") return "Cold-pressed lemon may be phototoxic; source-anchor the exact material before any practical use.";
    if (name === "Neroli") return "Neroli flower oil is distinct from bitter-orange peel oil; no profile-specific phototoxicity guidance is anchored here yet.";
    return "No profile-specific phototoxicity guidance is anchored in this V0.1 profile; verify before any practical use.";
  }

  atlas.holyOilRoom.profiles = rows.map(([name, botanicalName, plantPart, aroma, chemistry, safety]) => {
    const mists = mistByOil.get(name) || [];
    const elements = mists.map((mist) => mist.element);
    const meridians = [...new Set(mists.flatMap((mist) => mist.meridians))];
    const aromaticBodyworkStudy = "Aromatic Bodywork Study only: this profile supports scent literacy, session atmosphere, and personal correspondence notes. It does not prescribe topical application, acupoint treatment, ingestion, dosing, or medical care.";
    return {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      name,
      botanicalName,
      plantPart,
      extractionMethod: extractionFor(name, plantPart),
      aroma,
      chemistry,
      elements,
      meridians,
      currentUseLayer: ["ritual_aroma_correspondence", "educational_reference", "source_to_verify", "safety_pending"],
      safetyStatus: "general_caution",
      safetySummary: safety,
      topicalBoundary: "not_prescribed_in_app",
      ingestionBoundary: "no_ingestion_guidance",
      phototoxicityCaution: phototoxicityFor(name),
      skinSensitivityCaution: "Skin response, oxidation, concentration, individual sensitivity, and product age can matter. HeartStone does not provide topical instructions or dilution guidance in this schema pass.",
      pregnancyChildrenPetsCaution: "Pregnancy, children, pets, respiratory sensitivity, allergies, medications, and health conditions require qualified source review before practical use.",
      medicalBoundaryNote: "Educational aroma/correspondence profile only. Not medical advice, not diagnosis, not treatment, and not a substitute for qualified care.",
      sources: safetySources.map((source) => ({ ...source, lastReviewedDate: "2026-07-01" })),
      lastReviewedDate: "2026-07-01",
      aromaticBodyworkStudy,
      safety,
      massageStudy: aromaticBodyworkStudy,
      mineralBridge: `Compare ${name}'s plant part, dominant aroma family, and ${elements.join(" / ") || "open"} elemental placement with minerals sharing the same visual or correspondence field. This is a reflective bridge, not chemical equivalence.`,
      reflection: `What changes when ${name} is studied first as botanical identity and volatile chemistry, then as aroma memory and personal correspondence?`,
      status: "source_to_verify",
      primaryChakras: [],
      secondaryChakras: [],
      tertiaryChakras: [],
      chakraLayer: "correspondence_pending",
      yinYangQuality: "source_to_verify"
    };
  });
})();
