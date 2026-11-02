(function buildLapidisV11() {
  const journey = {
    id: "alexandrite-changing-light",
    title: "Alexandrite and the Changing Light",
    subtitle: "The first LAPIDIS journey / vision changes when illumination changes",
    mineralId: "alexandrite",
    stations: [
      {
        id: "earth-birth",
        number: 1,
        name: "Earth Birth",
        layer: "mineral_fact",
        text: "Meet alexandrite first as chromium-bearing chrysoberyl: BeAl2O4 organized in the orthorhombic crystal system. Its identity begins with chemistry, structure, hardness, habit, and geological setting before symbolism enters.",
        prompt: "Which observable property would you use first to separate mineral fact from first impression?"
      },
      {
        id: "changing-light",
        number: 2,
        name: "Changing Light",
        layer: "scientific_evidence",
        text: "Alexandrite's celebrated color change arises from selective absorption associated with chromium and the different spectral balance of daylight and warmer artificial illumination. The stone does not become a different mineral; the relationship among light source, absorption, and human vision changes.",
        prompt: "What remains constant when appearance changes, and what genuinely changes with the light?"
      },
      {
        id: "locality-trail",
        number: 3,
        name: "Locality Trail",
        layer: "source_to_verify",
        text: "Begin with the Ural Mountains reference, then compare the developing LAPIDIS locality trail through Brazil, Sri Lanka, and Tanzania. Later sourcing will distinguish historical discovery, type-locality language, deposit geology, and modern gem production.",
        prompt: "How does origin alter the questions you would ask of two outwardly similar stones?"
      },
      {
        id: "gemologist-lens",
        number: 4,
        name: "Gemologist's Lens",
        layer: "mineral_fact",
        text: "Practice disciplined observation: color under more than one light source, vitreous luster, strong durability at Mohs 8.5, crystal form, inclusions, and the difference between a mineral species and a gem variety. Identification belongs to converging evidence, not color alone.",
        prompt: "Which observation would you record before allowing rarity or beauty to influence your judgment?"
      },
      {
        id: "heartstone-integration",
        number: 5,
        name: "HeartStone Integration",
        layer: "personal_reflection",
        text: "The first Suit socket is the Left Eye Visor: a personal symbol for learning to change interpretation without abandoning reality. This is an educational and reflective correspondence, not a biomedical claim or a supernatural promise.",
        prompt: "Where might a change of illumination reveal a truer reading without changing the underlying facts?"
      }
    ]
  };

  window.LAPIDIS_V11 = {
    journey,
    specimenLadder: [
      { id: "host-rock", number: 1, name: "Host Rock", subtitle: "The geological neighborhood", color: "#273f45", text: "Begin before the gemstone. Read matrix, associated minerals, grain boundaries, weathering, and the evidence that tells where chrysoberyl grew. The host is not waste around the prize; it is the first page of the formation story." },
      { id: "low-grade", number: 2, name: "Low-Grade", subtitle: "Identity before perfection", color: "#426f55", text: "Color may be muted, included, fractured, small, or only weakly changing. This stage trains identification without allowing beauty, price, or rarity to replace chemistry and structure." },
      { id: "good-specimen", number: 3, name: "Good Specimen", subtitle: "Readable form and response", color: "#178b69", text: "A good specimen makes several properties legible together: chrysoberyl identity, recognizable habit or gem material, a useful daylight-to-warm-light response, and enough context to study honestly." },
      { id: "museum-grade", number: 4, name: "Museum-Grade", subtitle: "Context, rarity, and documentation", color: "#8b1e3f", text: "Museum grade is not size alone. It joins exceptional quality with provenance, locality, preparation, stability, comparative value, and documentation strong enough to teach beyond the object itself." },
      { id: "beyond-belief", number: 5, name: "Beyond-Belief", subtitle: "The White-Fire encounter", color: "#f7f2a2", text: "The final stage is a personal astonishment category rather than a market grade. It names the rare encounter in which mineral fact, color change, locality, responsibility, and felt meaning become unforgettable without losing their boundaries." }
    ],
    suitSockets: [
      { id: "vision", name: "Left Eye Visor", fixedMineralId: "alexandrite", note: "Awakens when all five Alexandrite stations are remembered." },
      { id: "hand", name: "Working Hand", defaultMineralId: "quartz", note: "Choose a mineral as a study companion for craft, touch, and deliberate work." },
      { id: "foot", name: "Grounding Foot", defaultMineralId: "hematite", note: "Choose a mineral as a study companion for place, weight, and geological ground." }
    ]
  };
})();
