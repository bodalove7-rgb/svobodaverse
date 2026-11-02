window.ATLAS_DATA = {
  evidenceLabels: {
    mineral_fact: "Mineral fact",
    traditional_tcm: "Traditional TCM",
    traditional_crystal: "Crystal tradition",
    bodywork_reflexology: "Bodywork/reflexology",
    scientific_evidence: "Scientific evidence",
    speculative_bridge: "Speculative bridge",
    personal_reflection: "Personal reflection"
  },
  cycles: {
    sheng: {
      name: "Sheng generating cycle",
      path: ["Wood", "Fire", "Earth", "Metal", "Water", "Wood"],
      summary: "Each element nourishes the next: mother feeds child, spring grows into flame, flame returns to soil, soil condenses metal, metal enriches water, water feeds wood."
    },
    ke: {
      name: "Ke control cycle",
      path: ["Wood", "Earth", "Water", "Fire", "Metal", "Wood"],
      summary: "Each element restrains another so no force dominates: roots hold earth, earth banks water, water cools fire, fire shapes metal, metal cuts wood."
    },
    cheng: {
      name: "Cheng overacting cycle",
      path: ["Wood overacts on Earth", "Earth overacts on Water", "Water overacts on Fire", "Fire overacts on Metal", "Metal overacts on Wood"],
      summary: "A healthy control relationship becomes excessive. The atlas treats this as a pattern of imbalance, not a diagnosis."
    },
    wu: {
      name: "Wu insulting cycle",
      path: ["Wood insults Metal", "Metal insults Fire", "Fire insults Water", "Water insults Earth", "Earth insults Wood"],
      summary: "A weakened controller is counter-attacked in reverse. This is useful for study of complex correspondences and symbolic patterning."
    }
  },
  elements: [
    {
      name: "Wood",
      glyph: "Mu",
      color: "#00b866",
      season: "Spring",
      direction: "East",
      yinOrgan: "Liver",
      yangOrgan: "Gallbladder",
      emotionImbalanced: "Anger, frustration, stagnation",
      emotionBalanced: "Creativity, vision, direction",
      spirit: "Hun",
      tissue: "Tendons and sinews",
      sense: "Eyes",
      taste: "Sour",
      sound: "Shouting",
      climate: "Wind",
      minerals: ["Green Aventurine", "Jade", "Malachite", "Emerald"],
      oils: ["Bergamot", "Lemon", "Cypress", "Rosemary", "Chamomile"],
      reflection: "Where is life asking for movement without forcing the branch?"
    },
    {
      name: "Fire",
      glyph: "Huo",
      color: "#ff2f4f",
      season: "Summer",
      direction: "South",
      yinOrgan: "Heart and Pericardium",
      yangOrgan: "Small Intestine and Triple Burner",
      emotionImbalanced: "Joy excess/lack, agitation, scattered spirit",
      emotionBalanced: "Love, warmth, presence",
      spirit: "Shen",
      tissue: "Blood vessels",
      sense: "Tongue",
      taste: "Bitter",
      sound: "Laughing",
      climate: "Heat",
      minerals: ["Ruby", "Garnet", "Rose Quartz", "Carnelian", "Rhodonite"],
      oils: ["Rose", "Neroli", "Ylang Ylang", "Lavender", "Jasmine"],
      reflection: "What brings warmth without burning the field?"
    },
    {
      name: "Earth",
      glyph: "Tu",
      color: "#e7b51f",
      season: "Late summer",
      direction: "Center",
      yinOrgan: "Spleen",
      yangOrgan: "Stomach",
      emotionImbalanced: "Worry, rumination, heaviness",
      emotionBalanced: "Groundedness, nourishment, clarity",
      spirit: "Yi",
      tissue: "Muscles",
      sense: "Mouth",
      taste: "Sweet",
      sound: "Singing",
      climate: "Dampness",
      minerals: ["Citrine", "Tiger's Eye", "Yellow Jasper", "Amber"],
      oils: ["Ginger", "Fennel", "Cardamom", "Frankincense", "Vetiver"],
      reflection: "What needs digestion, simplification, and steady tending?"
    },
    {
      name: "Metal",
      glyph: "Jin",
      color: "#8fb5cf",
      season: "Autumn",
      direction: "West",
      yinOrgan: "Lung",
      yangOrgan: "Large Intestine",
      emotionImbalanced: "Grief, sadness, rigidity",
      emotionBalanced: "Clarity, release, refinement",
      spirit: "Po",
      tissue: "Skin and body hair",
      sense: "Nose",
      taste: "Pungent",
      sound: "Weeping",
      climate: "Dryness",
      minerals: ["Clear Quartz", "White Topaz", "Moonstone", "Selenite"],
      oils: ["Eucalyptus", "Tea Tree", "Peppermint", "Thyme", "Benzoin"],
      reflection: "What can be released so the breath becomes precise again?"
    },
    {
      name: "Water",
      glyph: "Shui",
      color: "#176bff",
      season: "Winter",
      direction: "North",
      yinOrgan: "Kidney",
      yangOrgan: "Bladder",
      emotionImbalanced: "Fear, depletion, paralysis",
      emotionBalanced: "Courage, wisdom, endurance",
      spirit: "Zhi",
      tissue: "Bones",
      sense: "Ears",
      taste: "Salty",
      sound: "Groaning",
      climate: "Cold",
      minerals: ["Lapis Lazuli", "Black Tourmaline", "Aquamarine", "Obsidian"],
      oils: ["Cedarwood", "Vetiver", "Clary Sage", "Clove", "Juniper"],
      reflection: "Where does courage return when the system is allowed to rest?"
    }
  ],
  meridians: [
    { name: "Lung", element: "Metal", pair: "Large Intestine", time: "3-5 AM", yinYang: "Yin", emotion: "Grief", spirit: "Po", tissue: "Skin", sense: "Nose", zone: "Ball of foot, chest/lung reflex, thumb-side hand line", oils: ["Eucalyptus", "Benzoin"], minerals: ["Clear Quartz", "Selenite"] },
    { name: "Large Intestine", element: "Metal", pair: "Lung", time: "5-7 AM", yinYang: "Yang", emotion: "Letting go", spirit: "Po", tissue: "Skin", sense: "Nose", zone: "Colon reflex path through sole and palm", oils: ["Peppermint", "Tea Tree"], minerals: ["White Topaz", "Clear Quartz"] },
    { name: "Stomach", element: "Earth", pair: "Spleen", time: "7-9 AM", yinYang: "Yang", emotion: "Nourishment", spirit: "Yi", tissue: "Muscle", sense: "Mouth", zone: "Central sole digestive reflex", oils: ["Ginger", "Fennel"], minerals: ["Citrine", "Amber"] },
    { name: "Spleen", element: "Earth", pair: "Stomach", time: "9-11 AM", yinYang: "Yin", emotion: "Worry", spirit: "Yi", tissue: "Muscle", sense: "Mouth", zone: "Inner arch and midfoot digestion field", oils: ["Cardamom", "Vetiver"], minerals: ["Tiger's Eye", "Yellow Jasper"] },
    { name: "Heart", element: "Fire", pair: "Small Intestine", time: "11 AM-1 PM", yinYang: "Yin", emotion: "Joy", spirit: "Shen", tissue: "Blood vessels", sense: "Tongue", zone: "Ball of left foot, upper palm heart reflex", oils: ["Rose", "Lavender"], minerals: ["Ruby", "Rose Quartz"] },
    { name: "Small Intestine", element: "Fire", pair: "Heart", time: "1-3 PM", yinYang: "Yang", emotion: "Discernment", spirit: "Shen", tissue: "Blood vessels", sense: "Tongue", zone: "Lower abdomen reflex and ulnar hand pathway", oils: ["Neroli", "Ylang Ylang"], minerals: ["Carnelian", "Rhodonite"] },
    { name: "Bladder", element: "Water", pair: "Kidney", time: "3-5 PM", yinYang: "Yang", emotion: "Alertness", spirit: "Zhi", tissue: "Bones", sense: "Ears", zone: "Heel, spine line, bladder reflex", oils: ["Juniper", "Cedarwood"], minerals: ["Obsidian", "Black Tourmaline"] },
    { name: "Kidney", element: "Water", pair: "Bladder", time: "5-7 PM", yinYang: "Yin", emotion: "Fear", spirit: "Zhi", tissue: "Bones", sense: "Ears", zone: "Kidney reflex center sole, inner ankle, ear concha study zone", oils: ["Vetiver", "Clary Sage"], minerals: ["Lapis Lazuli", "Aquamarine"] },
    { name: "Pericardium", element: "Fire", pair: "Triple Burner", time: "7-9 PM", yinYang: "Yin", emotion: "Protection", spirit: "Shen", tissue: "Circulation", sense: "Tongue", zone: "Palm center and chest reflex", oils: ["Jasmine", "Rose"], minerals: ["Rose Quartz", "Garnet"] },
    { name: "Triple Burner", element: "Fire", pair: "Pericardium", time: "9-11 PM", yinYang: "Yang", emotion: "Regulation", spirit: "Shen", tissue: "Fascia/fluid metabolism", sense: "Tongue", zone: "Three body cavities as whole-system regulation map", oils: ["Lavender", "Neroli"], minerals: ["Carnelian", "Ruby"] },
    { name: "Gallbladder", element: "Wood", pair: "Liver", time: "11 PM-1 AM", yinYang: "Yang", emotion: "Decision", spirit: "Hun", tissue: "Tendons", sense: "Eyes", zone: "Outer foot line, hip/sciatic reflex, lateral body", oils: ["Rosemary", "Lemon"], minerals: ["Malachite", "Green Aventurine"] },
    { name: "Liver", element: "Wood", pair: "Gallbladder", time: "1-3 AM", yinYang: "Yin", emotion: "Anger", spirit: "Hun", tissue: "Tendons", sense: "Eyes", zone: "Right foot liver reflex, inner leg channel study line", oils: ["Bergamot", "Cypress"], minerals: ["Jade", "Emerald"] }
  ],
  minerals: [
    {
      name: "Malachite",
      element: "Wood",
      colors: ["#0d7e52", "#1fc36f", "#062f27"],
      chemistry: "Cu2CO3(OH)2",
      crystalSystem: "Monoclinic",
      hardness: "3.5-4",
      formation: "Secondary copper mineral formed in oxidized copper deposits, often banded, botryoidal, or stalactitic.",
      care: "Soft and copper-bearing. Keep out of water elixirs; do not inhale or ingest dust.",
      blocks: [
        { layer: "mineral_fact", text: "Malachite is a copper carbonate hydroxide mineral with vivid green banding, common in the oxidized zones of copper deposits." },
        { layer: "traditional_tcm", text: "In this atlas it enters through Wood: green, spring movement, Liver/Gallbladder, tendons, eyes, Hun, and the movement from anger into vision." },
        { layer: "traditional_crystal", text: "Crystal traditions often describe Malachite as a stone of transformation, emotional clearing, protection, and heart-centered change." },
        { layer: "speculative_bridge", text: "Its copper chemistry and green visual field invite a conductivity-and-growth reading, but that bridge is symbolic rather than clinical evidence." },
        { layer: "personal_reflection", text: "Where has frustration become stored motion, and what would it look like to let that motion become direction?" }
      ]
    },
    {
      name: "Green Aventurine",
      element: "Wood",
      colors: ["#5ebd78", "#b7f0ba", "#2f7d52"],
      chemistry: "Quartz with green mica inclusions",
      crystalSystem: "Trigonal quartz aggregate",
      hardness: "6.5-7",
      formation: "Quartzite or massive quartz containing fuchsite or other platy inclusions that create aventurescence.",
      care: "Durable for handling; cleanse gently and avoid harsh chemicals.",
      blocks: [
        { layer: "mineral_fact", text: "Green Aventurine is a quartz variety colored by microscopic inclusions, commonly green fuchsite mica." },
        { layer: "traditional_tcm", text: "Wood correspondence emphasizes renewal, growth, planning, and the soft return of creative movement." },
        { layer: "traditional_crystal", text: "Often associated with opportunity, gentle growth, optimism, and heart-field steadiness." },
        { layer: "personal_reflection", text: "What small green beginning wants permission to grow?" }
      ]
    },
    {
      name: "Jade",
      element: "Wood",
      colors: ["#6dbd92", "#d7f0d5", "#246144"],
      chemistry: "Jadeite NaAlSi2O6 or nephrite Ca2(Mg,Fe)5Si8O22(OH)2",
      crystalSystem: "Monoclinic",
      hardness: "6-7",
      formation: "High-pressure metamorphic environments for jadeite; tremolite-actinolite nephrite in metamorphic settings.",
      care: "Tough and wearable; avoid acids and extreme heat.",
      blocks: [
        { layer: "mineral_fact", text: "Jade is a gem name for two different minerals: jadeite and nephrite, both prized for exceptional toughness." },
        { layer: "traditional_tcm", text: "As a green, durable, historically East Asian stone, Jade fits Wood as cultivated vitality, longevity, and balanced growth." },
        { layer: "traditional_crystal", text: "Traditions often connect Jade with harmony, prosperity, protection, and calm good fortune." },
        { layer: "personal_reflection", text: "What does strength feel like when it is smooth rather than sharp?" }
      ]
    },
    {
      name: "Emerald",
      element: "Wood",
      colors: ["#087d4d", "#19b86b", "#053b2c"],
      chemistry: "Be3Al2Si6O18 colored by chromium/vanadium",
      crystalSystem: "Hexagonal",
      hardness: "7.5-8",
      formation: "Beryl variety formed in hydrothermal, pegmatitic, and metamorphic environments under rare chemical conditions.",
      care: "Often included and oil-treated; avoid ultrasonic cleaning and harsh heat.",
      blocks: [
        { layer: "mineral_fact", text: "Emerald is green beryl, colored mainly by chromium and/or vanadium, and is often naturally included." },
        { layer: "traditional_tcm", text: "Wood alignment centers vision, eyes, spring renewal, and the refined courage to grow toward light." },
        { layer: "traditional_crystal", text: "Emerald is widely associated with love, wisdom, renewal, and prosperity." },
        { layer: "personal_reflection", text: "What vision is precious enough to protect while it forms?" }
      ]
    },
    {
      name: "Ruby",
      element: "Fire",
      colors: ["#9f1239", "#f43f5e", "#5f0f2f"],
      chemistry: "Al2O3 colored by chromium",
      crystalSystem: "Trigonal",
      hardness: "9",
      formation: "Corundum variety formed in metamorphic rocks and some igneous environments under low-silica conditions.",
      care: "Very durable; fracture-filled stones need gentler care.",
      blocks: [
        { layer: "mineral_fact", text: "Ruby is red corundum, colored by chromium, with excellent hardness and brilliance." },
        { layer: "traditional_tcm", text: "Fire correspondence emphasizes Heart, Shen, warmth, circulation, summer, joy, and presence." },
        { layer: "traditional_crystal", text: "Ruby is traditionally connected with vitality, passion, courage, and heart fire." },
        { layer: "personal_reflection", text: "Where can warmth become presence instead of pressure?" }
      ]
    },
    {
      name: "Rose Quartz",
      element: "Fire",
      colors: ["#f4a7bb", "#ffd7df", "#c96888"],
      chemistry: "SiO2 with color from microscopic inclusions or lattice effects",
      crystalSystem: "Trigonal",
      hardness: "7",
      formation: "Massive quartz in pegmatitic environments; commonly translucent pink.",
      care: "Durable, but color may fade with prolonged strong sunlight.",
      blocks: [
        { layer: "mineral_fact", text: "Rose Quartz is a pink quartz variety, usually massive rather than well-formed as crystals." },
        { layer: "traditional_tcm", text: "Fire mapping emphasizes Heart/Pericardium, Shen calming, warmth, connection, and softened joy." },
        { layer: "traditional_crystal", text: "Commonly used symbolically for compassion, tenderness, forgiveness, and heart healing." },
        { layer: "personal_reflection", text: "What softens when the heart is not asked to perform?" }
      ]
    },
    {
      name: "Carnelian",
      element: "Fire",
      colors: ["#b53a16", "#f97316", "#ffbd72"],
      chemistry: "SiO2 chalcedony colored by iron oxides",
      crystalSystem: "Trigonal microcrystalline quartz",
      hardness: "6.5-7",
      formation: "Silica-rich fluids deposit chalcedony in cavities; iron produces orange-red tones.",
      care: "Durable for handling; avoid prolonged harsh sunlight for dyed material.",
      blocks: [
        { layer: "mineral_fact", text: "Carnelian is orange to reddish chalcedony, a microcrystalline quartz colored by iron." },
        { layer: "traditional_tcm", text: "Fire correspondence reads it as warmth, action, circulation, joy, and embodied confidence." },
        { layer: "traditional_crystal", text: "Traditionally associated with vitality, motivation, creativity, and courage." },
        { layer: "personal_reflection", text: "What action becomes easy when the body feels warm enough to begin?" }
      ]
    },
    {
      name: "Citrine",
      element: "Earth",
      colors: ["#d69222", "#ffd66b", "#8f5a12"],
      chemistry: "SiO2 quartz, yellow to orange",
      crystalSystem: "Trigonal",
      hardness: "7",
      formation: "Natural citrine is uncommon; many market stones are heat-treated amethyst or smoky quartz.",
      care: "Durable; protect from prolonged strong sunlight to reduce fading risk.",
      blocks: [
        { layer: "mineral_fact", text: "Citrine is yellow to orange quartz. Much commercial citrine is heat-treated amethyst or smoky quartz." },
        { layer: "traditional_tcm", text: "Earth correspondence links it with Spleen/Stomach, digestion, center, nourishment, and clarity." },
        { layer: "traditional_crystal", text: "Often associated with abundance, confidence, optimism, and solar warmth." },
        { layer: "personal_reflection", text: "What can be metabolized into useful nourishment now?" }
      ]
    },
    {
      name: "Tiger's Eye",
      element: "Earth",
      colors: ["#9b651f", "#d5a33d", "#3f2b13"],
      chemistry: "Quartz replacing fibrous crocidolite",
      crystalSystem: "Trigonal quartz aggregate",
      hardness: "6.5-7",
      formation: "Pseudomorphous quartz replacement creates chatoyancy from preserved fibrous texture.",
      care: "Durable when polished; avoid acids and rough abrasion.",
      blocks: [
        { layer: "mineral_fact", text: "Tiger's Eye is chatoyant quartz whose silky optical effect comes from fibrous structure." },
        { layer: "traditional_tcm", text: "Earth mapping emphasizes grounded perception, centered courage, and practical focus." },
        { layer: "traditional_crystal", text: "Traditionally connected to protection, discernment, confidence, and steady action." },
        { layer: "personal_reflection", text: "What do you see clearly when you stop rushing?" }
      ]
    },
    {
      name: "Amber",
      element: "Earth",
      colors: ["#c87516", "#ffc857", "#7a3f0c"],
      chemistry: "Fossilized plant resin",
      crystalSystem: "Amorphous organic gem",
      hardness: "2-2.5",
      formation: "Ancient tree resin polymerized and fossilized over geologic time.",
      care: "Soft, heat-sensitive, and vulnerable to solvents; handle gently.",
      blocks: [
        { layer: "mineral_fact", text: "Amber is fossilized resin, an organic gem rather than a crystalline mineral." },
        { layer: "traditional_tcm", text: "Earth correspondence emphasizes warmth, nourishment, memory, center, and the sweetness of preserved life." },
        { layer: "traditional_crystal", text: "Often associated with warmth, comfort, ancestral memory, and gentle protection." },
        { layer: "personal_reflection", text: "What old sunlight still lives inside the body?" }
      ]
    },
    {
      name: "Clear Quartz",
      element: "Metal",
      colors: ["#dceeff", "#ffffff", "#9fb3c8"],
      chemistry: "SiO2",
      crystalSystem: "Trigonal",
      hardness: "7",
      formation: "Forms from silica-rich hydrothermal fluids, pegmatites, and many geologic environments.",
      care: "Durable; avoid thermal shock.",
      blocks: [
        { layer: "mineral_fact", text: "Clear Quartz is crystalline silicon dioxide and one of Earth's most abundant and important mineral families." },
        { layer: "scientific_evidence", text: "Quartz is piezoelectric: mechanical stress can generate electrical charge, which is why quartz is used in timing and electronic applications." },
        { layer: "traditional_tcm", text: "Metal correspondence emphasizes clarity, precision, Lung, breath, refinement, and release." },
        { layer: "traditional_crystal", text: "Crystal traditions often treat Clear Quartz as an amplifier, cleanser, and general-purpose clarity stone." },
        { layer: "personal_reflection", text: "What becomes simple when the field is clear?" }
      ]
    },
    {
      name: "Selenite",
      element: "Metal",
      colors: ["#eef4ff", "#ffffff", "#c7d2e5"],
      chemistry: "CaSO4.2H2O",
      crystalSystem: "Monoclinic",
      hardness: "2",
      formation: "Gypsum variety formed in evaporite deposits and sedimentary environments.",
      care: "Very soft and water-sensitive; keep dry and handle gently.",
      blocks: [
        { layer: "mineral_fact", text: "Selenite is a transparent to translucent gypsum variety, very soft and easily scratched." },
        { layer: "traditional_tcm", text: "Metal mapping emphasizes purification, breath, release, and luminous refinement." },
        { layer: "traditional_crystal", text: "Often used symbolically for clearing, calm, spiritual light, and space purification." },
        { layer: "personal_reflection", text: "What needs a clean edge and a quiet room?" }
      ]
    },
    {
      name: "Moonstone",
      element: "Metal",
      colors: ["#d9e5ff", "#fff7e6", "#aab8d6"],
      chemistry: "Feldspar group, commonly orthoclase/albite intergrowth",
      crystalSystem: "Monoclinic/triclinic feldspar intergrowth",
      hardness: "6-6.5",
      formation: "Exsolution layers in feldspar scatter light to create adularescence.",
      care: "Moderate hardness with cleavage; protect from knocks.",
      blocks: [
        { layer: "mineral_fact", text: "Moonstone is a feldspar gem famous for adularescence, a floating glow caused by layered mineral intergrowth." },
        { layer: "traditional_tcm", text: "Metal correspondence in this atlas emphasizes reflective clarity, breath, and release into quiet luminosity." },
        { layer: "traditional_crystal", text: "Traditions often associate Moonstone with intuition, cycles, tenderness, and inner tides." },
        { layer: "personal_reflection", text: "What rhythm appears when you stop demanding daylight from the night?" }
      ]
    },
    {
      name: "Lapis Lazuli",
      element: "Water",
      colors: ["#1e3a8a", "#2855c7", "#d4a72c"],
      chemistry: "Rock containing lazurite, calcite, pyrite, and related minerals",
      crystalSystem: "Composite rock",
      hardness: "5-6",
      formation: "Metamorphic limestone altered by contact metamorphism and mineral-rich fluids.",
      care: "Avoid acids, ultrasonic cleaning, and harsh chemicals.",
      blocks: [
        { layer: "mineral_fact", text: "Lapis Lazuli is a rock, not a single mineral, typically containing lazurite with calcite and pyrite." },
        { layer: "traditional_tcm", text: "Water mapping emphasizes depth, Kidney, ears, bones, Zhi, winter, wisdom, and courage." },
        { layer: "traditional_crystal", text: "Often associated with truth, insight, deep communication, and inner authority." },
        { layer: "personal_reflection", text: "What truth becomes audible in deep water?" }
      ]
    },
    {
      name: "Black Tourmaline",
      element: "Water",
      colors: ["#111827", "#2f3645", "#05070b"],
      chemistry: "Complex borosilicate, commonly schorl",
      crystalSystem: "Trigonal",
      hardness: "7-7.5",
      formation: "Common in granitic pegmatites, metamorphic rocks, and hydrothermal environments.",
      care: "Generally durable; striated crystals can fracture if dropped.",
      blocks: [
        { layer: "mineral_fact", text: "Black Tourmaline, commonly schorl, is a complex borosilicate mineral with strongly striated crystals." },
        { layer: "traditional_tcm", text: "Water correspondence emphasizes grounding into the deep root: Kidney, bones, fear transformed into endurance." },
        { layer: "traditional_crystal", text: "Widely used symbolically for protection, grounding, boundary, and energetic absorption." },
        { layer: "personal_reflection", text: "What boundary lets the nervous system exhale?" }
      ]
    },
    {
      name: "Aquamarine",
      element: "Water",
      colors: ["#78d6e8", "#d6fbff", "#2b92b4"],
      chemistry: "Be3Al2Si6O18 colored by iron",
      crystalSystem: "Hexagonal",
      hardness: "7.5-8",
      formation: "Beryl variety formed mainly in granitic pegmatites and hydrothermal settings.",
      care: "Durable; protect from hard knocks and heat treatment uncertainty.",
      blocks: [
        { layer: "mineral_fact", text: "Aquamarine is blue to blue-green beryl, colored by iron, and is usually clearer than emerald." },
        { layer: "traditional_tcm", text: "Water correspondence emphasizes calm depth, Kidney/Bladder, ears, fear softened into wisdom." },
        { layer: "traditional_crystal", text: "Often associated with calm communication, courage, cooling, and sea-like clarity." },
        { layer: "personal_reflection", text: "What fear becomes speakable when the water is clear?" }
      ]
    },
    {
      name: "Obsidian",
      element: "Water",
      colors: ["#050505", "#302a32", "#6d4a7a"],
      chemistry: "Volcanic glass, silica-rich",
      crystalSystem: "Amorphous",
      hardness: "5-5.5",
      formation: "Rapidly cooled volcanic lava with little to no crystal growth.",
      care: "Can chip to extremely sharp edges; handle broken pieces carefully.",
      blocks: [
        { layer: "mineral_fact", text: "Obsidian is natural volcanic glass formed by rapid cooling of silica-rich lava." },
        { layer: "traditional_tcm", text: "Water mapping emphasizes the deep unknown, fear, ancestral memory, winter, and the courage to look below the surface." },
        { layer: "traditional_crystal", text: "Traditionally used for shadow work, protection, truth, and deep clearing." },
        { layer: "personal_reflection", text: "What becomes less frightening when it is finally seen?" }
      ]
    }
  ],
  reflexology: [
    { area: "Toes", corresponds: "Head, brain, eyes, ears, sinuses", layer: "bodywork_reflexology" },
    { area: "Ball of foot", corresponds: "Heart, lungs, thorax", layer: "bodywork_reflexology" },
    { area: "Center of foot", corresponds: "Liver, gallbladder, stomach, pancreas, spleen, kidneys", layer: "bodywork_reflexology" },
    { area: "Heel", corresponds: "Lower back, bladder, reproductive system, sciatic nerve", layer: "bodywork_reflexology" },
    { area: "Inner arch", corresponds: "Spine and vertebral column", layer: "bodywork_reflexology" },
    { area: "Ear concha", corresponds: "Vagus-adjacent auricular territory for parasympathetic study", layer: "scientific_evidence" }
  ],
  bridges: [
    { title: "Vibration", text: "Qi, crystal lattice order, scent chemistry, biophoton fields, and Hermetic vibration become one correspondence family when treated as layered language.", layer: "speculative_bridge" },
    { title: "Body as hologram", text: "Foot, hand, ear, iris, and face maps express the same microcosm/macrocosm principle used in reflexology and correspondence systems.", layer: "bodywork_reflexology" },
    { title: "Emotion is embodied", text: "TCM organ-emotion maps, somatic therapy, limbic pathways, autonomic regulation, and epigenetic environment all point toward body-mind continuity.", layer: "scientific_evidence" },
    { title: "Consciousness participates", text: "The atlas treats intention as a personal-study layer: meaningful in practice and reflection, not used as proof of medical causation.", layer: "personal_reflection" }
  ]
};

window.ATLAS_DATA.lapidis = (() => {
  const specimenStages = ["Host rock", "Low-grade specimen", "Good specimen", "Museum-grade specimen", "Beyond-Belief specimen"];
  const elementMeridians = {
    Wood: ["Liver", "Gallbladder"],
    Fire: ["Heart", "Pericardium", "Small Intestine", "Triple Burner"],
    Earth: ["Spleen", "Stomach"],
    Metal: ["Lung", "Large Intestine"],
    Water: ["Kidney", "Bladder"]
  };

  const seedMinerals = [
    ["quartz", "Quartz", ["Rock crystal", "Clear Quartz"], "Silicate", "SiO2", "Trigonal", "7", "Vitreous", "White", "None; conchoidal fracture", "Prismatic crystals, druses, massive veins", ["#eaf7ff", "#ffffff", "#9fb3c8"], ["Brazil", "Arkansas, USA", "Madagascar", "Alps"], "Global silica-rich environments", "Metal", "Clarifying amplifier and master reference stone."],
    ["amethyst", "Amethyst", ["Purple quartz"], "Silicate", "SiO2 with iron/color centers", "Trigonal", "7", "Vitreous", "White", "None; conchoidal fracture", "Prismatic crystals, geodes, clusters", ["#7c3aed", "#c4a5ff", "#31205f"], ["Brazil", "Uruguay", "Zambia", "Arizona, USA"], "Classic geode and hydrothermal quartz localities", "Water", "A contemplative violet quartz for stillness, excess, and clear inward seeing."],
    ["citrine", "Citrine", ["Yellow quartz"], "Silicate", "SiO2", "Trigonal", "7", "Vitreous", "White", "None; conchoidal fracture", "Prismatic crystals and massive quartz", ["#d69222", "#ffd66b", "#8f5a12"], ["Brazil", "Madagascar", "Spain", "Scotland"], "Natural citrine localities are uncommon; much material is heat-treated quartz", "Earth", "Solar quartz for confidence, digestion, and useful optimism."],
    ["rose-quartz", "Rose Quartz", ["Pink quartz"], "Silicate", "SiO2", "Trigonal", "7", "Vitreous", "White", "None; conchoidal fracture", "Massive translucent quartz", ["#f4a7bb", "#ffd7df", "#c96888"], ["Brazil", "Madagascar", "South Dakota, USA", "Namibia"], "Pegmatitic quartz bodies", "Fire", "Soft pink quartz for Heart/Pericardium reflection and tenderness."],
    ["smoky-quartz", "Smoky Quartz", ["Cairngorm"], "Silicate", "SiO2 with radiation-induced color centers", "Trigonal", "7", "Vitreous", "White", "None; conchoidal fracture", "Prismatic crystals, points, clusters", ["#6b4f3b", "#b59a7a", "#2e2119"], ["Swiss Alps", "Scotland", "Brazil", "Colorado, USA"], "Granitic and alpine cleft environments", "Earth", "Grounding quartz for steadiness and practical embodiment."],
    ["agate", "Agate", ["Banded chalcedony"], "Silicate", "SiO2 microcrystalline quartz", "Trigonal aggregate", "6.5-7", "Waxy to vitreous", "White", "None; conchoidal fracture", "Banded nodules, geodes, seams", ["#d6a56f", "#f2e2c4", "#744b36"], ["Brazil", "Botswana", "Mexico", "Lake Superior, USA"], "Cavity fillings in volcanic and sedimentary rocks", "Earth", "Layered memory stone for pattern recognition and slow formation."],
    ["jasper", "Jasper", ["Opaque chalcedony"], "Silicate", "SiO2 with mineral impurities", "Trigonal aggregate", "6.5-7", "Waxy to dull", "White", "None; conchoidal fracture", "Opaque massive nodules and beds", ["#9b2f21", "#d8a24c", "#3f2a1f"], ["Oregon, USA", "India", "Madagascar", "Australia"], "Silica-rich sedimentary and volcanic settings", "Earth", "Stabilizing Earth-family stone for endurance and grounded color."],
    ["opal", "Opal", ["Precious opal", "Common opal"], "Mineraloid", "Hydrated silica, SiO2.nH2O", "Amorphous", "5-6.5", "Vitreous to resinous", "White", "None; conchoidal fracture", "Nodules, seams, replacements", ["#f7fbff", "#72e1ff", "#ff7ccf"], ["Australia", "Ethiopia", "Mexico", "Nevada, USA"], "Silica gel deposits in voids and fractures", "Water", "Iridescent water-light stone for emotion, imagination, and shifting perception."],
    ["diamond", "Diamond", ["Carbon diamond"], "Native element", "C", "Cubic", "10", "Adamantine", "White", "Perfect octahedral cleavage", "Octahedra, dodecahedra, alluvial grains", ["#f7fbff", "#bde7ff", "#ffffff"], ["South Africa", "Botswana", "Canada", "Russia"], "Kimberlite, lamproite, and alluvial deposits", "Metal", "Final clarity stone and future crown socket for the Crystal Suit."],
    ["ruby", "Ruby", ["Red corundum"], "Oxide", "Al2O3 colored by chromium", "Trigonal", "9", "Vitreous to adamantine", "White", "No true cleavage; parting possible", "Hexagonal prisms, tabular crystals", ["#9f1239", "#f43f5e", "#5f0f2f"], ["Myanmar", "Mozambique", "Sri Lanka", "Thailand"], "Metamorphic marble and basalt-related deposits", "Fire", "Heart-fire corundum for vitality, courage, and mastered flame."],
    ["sapphire", "Sapphire", ["Blue corundum"], "Oxide", "Al2O3 with Fe/Ti color", "Trigonal", "9", "Vitreous", "White", "No true cleavage; parting possible", "Hexagonal crystals, waterworn pebbles", ["#1d4ed8", "#93c5fd", "#111b55"], ["Sri Lanka", "Kashmir", "Madagascar", "Montana, USA"], "Metamorphic and alluvial corundum deposits", "Water", "Blue corundum for disciplined perception and calm authority."],
    ["emerald", "Emerald", ["Green beryl"], "Silicate", "Be3Al2Si6O18 colored by Cr/V", "Hexagonal", "7.5-8", "Vitreous", "White", "Poor basal cleavage", "Hexagonal prisms, included crystals", ["#087d4d", "#19b86b", "#053b2c"], ["Colombia", "Zambia", "Brazil", "Afghanistan"], "Rare beryl formation where Be meets Cr/V-bearing rocks", "Wood", "Green beryl for vision, renewal, and protected growth."],
    ["aquamarine", "Aquamarine", ["Blue beryl"], "Silicate", "Be3Al2Si6O18 colored by iron", "Hexagonal", "7.5-8", "Vitreous", "White", "Poor basal cleavage", "Long hexagonal prisms", ["#78d6e8", "#d6fbff", "#2b92b4"], ["Brazil", "Pakistan", "Nigeria", "Madagascar"], "Granitic pegmatites", "Water", "Sea-blue beryl for calm communication and courage."],
    ["morganite", "Morganite", ["Pink beryl"], "Silicate", "Be3Al2Si6O18 colored by manganese", "Hexagonal", "7.5-8", "Vitreous", "White", "Poor basal cleavage", "Hexagonal prisms, tabular crystals", ["#f6a6b9", "#ffd6df", "#c9778f"], ["Madagascar", "Brazil", "Afghanistan", "California, USA"], "Lithium-rich pegmatites", "Fire", "Tender pink beryl for warm-hearted presence."],
    ["garnet", "Garnet", ["Almandine/Pyrope group"], "Silicate", "X3Y2(SiO4)3 group", "Cubic", "6.5-7.5", "Vitreous to resinous", "White", "None; conchoidal to uneven fracture", "Dodecahedra, trapezohedra, grains", ["#7f1d1d", "#dc2626", "#381010"], ["India", "Sri Lanka", "Tanzania", "Idaho, USA"], "Metamorphic rocks, skarns, and alluvial deposits", "Fire", "Deep red silicate group for devotion, stamina, and embodied warmth."],
    ["topaz", "Topaz", ["Imperial topaz", "Blue topaz"], "Silicate", "Al2SiO4(F,OH)2", "Orthorhombic", "8", "Vitreous", "White", "Perfect basal cleavage", "Prismatic crystals with striations", ["#f2c14e", "#9be3ff", "#fff0b0"], ["Brazil", "Pakistan", "Russia", "Utah, USA"], "F-rich pegmatites and rhyolitic cavities", "Metal", "Bright silicate for clarity, precision, and refined intention."],
    ["tourmaline", "Tourmaline", ["Elbaite", "Schorl", "Rubellite"], "Borosilicate", "Complex borosilicate group", "Trigonal", "7-7.5", "Vitreous", "White to pale", "Poor to none", "Striated prisms, triangular cross-sections", ["#111827", "#2dd4bf", "#ec4899"], ["Brazil", "Afghanistan", "Maine, USA", "Madagascar"], "Pegmatites and metamorphic rocks", "Water", "Complex borosilicate family for boundaries, color, and field protection."],
    ["black-tourmaline", "Black Tourmaline", ["Schorl"], "Borosilicate", "NaFe3Al6(BO3)3Si6O18(OH)4 approx.", "Trigonal", "7-7.5", "Vitreous", "White to gray", "Poor to none", "Strongly striated black prisms", ["#111827", "#2f3645", "#05070b"], ["Brazil", "Pakistan", "Maine, USA", "Namibia"], "Granitic pegmatites and metamorphic rocks", "Water", "Rooting tourmaline for boundary, protection, and deep nervous-system exhale."],
    ["moonstone", "Moonstone", ["Adularia"], "Silicate", "Feldspar intergrowth", "Monoclinic/triclinic", "6-6.5", "Vitreous to pearly", "White", "Perfect cleavage in two directions", "Massive gems, cleavage pieces", ["#d9e5ff", "#fff7e6", "#aab8d6"], ["Sri Lanka", "India", "Madagascar", "Tanzania"], "Layered feldspar intergrowths producing adularescence", "Metal", "Reflective feldspar for cycles, breath, and quiet luminosity."],
    ["labradorite", "Labradorite", ["Spectrolite"], "Silicate", "Plagioclase feldspar", "Triclinic", "6-6.5", "Vitreous to pearly", "White", "Perfect cleavage in two directions", "Massive pieces with labradorescence", ["#1f2937", "#22d3ee", "#f59e0b"], ["Labrador, Canada", "Finland", "Madagascar", "Oregon, USA"], "Mafic igneous rocks and anorthosite", "Water", "Dark feldspar flash for hidden color, intuition, and threshold perception."],
    ["sunstone", "Sunstone", ["Aventurescent feldspar"], "Silicate", "Feldspar with hematite/copper inclusions", "Triclinic", "6-6.5", "Vitreous", "White", "Perfect cleavage in two directions", "Cleavage pieces, tabular crystals", ["#f97316", "#ffd166", "#8c2f12"], ["Oregon, USA", "India", "Norway", "Tanzania"], "Feldspar-bearing igneous rocks", "Fire", "Warm feldspar for confidence, joy, and visible inner spark."],
    ["selenite", "Selenite", ["Gypsum crystal"], "Sulfate", "CaSO4.2H2O", "Monoclinic", "2", "Vitreous to pearly", "White", "Perfect cleavage", "Bladed crystals, wands, desert roses", ["#eef4ff", "#ffffff", "#c7d2e5"], ["Mexico", "Morocco", "Utah, USA", "Australia"], "Evaporite and sedimentary gypsum deposits", "Metal", "Soft luminous sulfate for clarity, cleansing, and the future spine socket."],
    ["calcite", "Calcite", ["Iceland spar"], "Carbonate", "CaCO3", "Trigonal", "3", "Vitreous", "White", "Perfect rhombohedral cleavage", "Rhombohedra, scalenohedra, massive limestone", ["#f8fafc", "#fcd34d", "#94a3b8"], ["Iceland", "Mexico", "Missouri, USA", "England"], "Limestone, marble, caves, hydrothermal veins", "Earth", "Carbonate teacher for structure, acid reaction, and steady transformation."],
    ["fluorite", "Fluorite", ["Fluorspar"], "Halide", "CaF2", "Cubic", "4", "Vitreous", "White", "Perfect octahedral cleavage", "Cubes, octahedra, massive veins", ["#7c3aed", "#22c55e", "#38bdf8"], ["England", "China", "Illinois, USA", "Mexico"], "Hydrothermal veins and sedimentary deposits", "Metal", "Cubic clarity stone for order, focus, and spectral color."],
    ["apatite", "Apatite", ["Fluorapatite"], "Phosphate", "Ca5(PO4)3(F,Cl,OH)", "Hexagonal", "5", "Vitreous", "White", "Poor", "Prismatic crystals, grains", ["#22d3ee", "#60a5fa", "#1d4ed8"], ["Mexico", "Brazil", "Madagascar", "Maine, USA"], "Pegmatites, metamorphic rocks, and phosphate deposits", "Water", "Blue-green phosphate for appetite, direction, and communicative depth."],
    ["turquoise", "Turquoise", ["Sky stone"], "Phosphate", "CuAl6(PO4)4(OH)8.4H2O", "Triclinic", "5-6", "Waxy to dull", "White to greenish", "Good to perfect but rarely seen", "Massive nodules, veins, crusts", ["#16c7c7", "#78eadf", "#8b5e34"], ["Arizona, USA", "Iran", "Egypt", "China"], "Secondary copper-aluminum phosphate in arid rocks", "Water", "Sky-blue phosphate for protection, voice, travel, and calm truth."],
    ["malachite", "Malachite", ["Green copper carbonate"], "Carbonate", "Cu2CO3(OH)2", "Monoclinic", "3.5-4", "Silky to dull", "Light green", "Perfect but rarely observed", "Banded, botryoidal, stalactitic masses", ["#0d7e52", "#1fc36f", "#062f27"], ["Democratic Republic of Congo", "Arizona, USA", "Namibia", "Russia"], "Oxidized copper deposits", "Wood", "Green copper carbonate for transformation, movement, and careful handling."],
    ["azurite", "Azurite", ["Blue copper carbonate"], "Carbonate", "Cu3(CO3)2(OH)2", "Monoclinic", "3.5-4", "Vitreous", "Light blue", "Perfect", "Tabular crystals, rosettes, masses", ["#0f3d91", "#1d4ed8", "#061b4a"], ["Morocco", "Arizona, USA", "Namibia", "France"], "Oxidized copper zones often with malachite", "Water", "Deep blue copper carbonate for insight and the mind's mineral sky."],
    ["chrysocolla", "Chrysocolla", ["Copper silicate gel"], "Silicate/mineraloid", "Hydrated copper aluminum silicate", "Mostly amorphous", "2.5-3.5", "Vitreous to earthy", "White to pale green", "None", "Botryoidal masses, crusts, seams", ["#18a999", "#1e88a8", "#0b4f6c"], ["Arizona, USA", "Peru", "Chile", "Democratic Republic of Congo"], "Oxidized copper deposits", "Water", "Blue-green copper material for communication, cooling, and gentle flow."],
    ["lapis-lazuli", "Lapis Lazuli", ["Lapis"], "Rock", "Lazurite-rich rock with calcite/pyrite", "Composite rock", "5-6", "Dull to vitreous", "Light blue", "Variable", "Massive blue rock with pyrite flecks", ["#1e3a8a", "#2855c7", "#d4a72c"], ["Afghanistan", "Chile", "Russia", "Pakistan"], "Metamorphosed limestone with lazurite", "Water", "Blue rock of truth, depth, and golden sparks of inner authority."],
    ["obsidian", "Obsidian", ["Volcanic glass"], "Mineraloid", "Silica-rich volcanic glass", "Amorphous", "5-5.5", "Vitreous", "White", "None; conchoidal fracture", "Glassy flows, nodules, sharp flakes", ["#050505", "#302a32", "#6d4a7a"], ["Mexico", "Oregon, USA", "Iceland", "Armenia"], "Rapidly cooled rhyolitic lava", "Water", "Volcanic glass for shadow work, truth, and careful edges."],
    ["hematite", "Hematite", ["Iron oxide"], "Oxide", "Fe2O3", "Trigonal", "5.5-6.5", "Metallic to earthy", "Red-brown", "None", "Botryoidal, tabular, massive ore", ["#3f3f46", "#8b1e1e", "#c0c0c0"], ["Brazil", "Lake Superior, USA", "England", "Australia"], "Banded iron formations and hydrothermal deposits", "Metal", "Iron oxide for grounding, blood-red streak, and embodied clarity."],
    ["magnetite", "Magnetite", ["Lodestone"], "Oxide", "Fe3O4", "Cubic", "5.5-6.5", "Metallic", "Black", "None", "Octahedra, massive ore, magnetic grains", ["#111111", "#3f3f46", "#6b7280"], ["Sweden", "South Africa", "New York, USA", "Australia"], "Igneous, metamorphic, and sedimentary iron deposits", "Metal", "Magnetic iron oxide for orientation, attraction, and directional force."],
    ["pyrite", "Pyrite", ["Fool's gold"], "Sulfide", "FeS2", "Cubic", "6-6.5", "Metallic", "Greenish black", "Poor", "Cubes, pyritohedra, masses", ["#b8860b", "#facc15", "#5d4308"], ["Spain", "Peru", "Italy", "Colorado, USA"], "Hydrothermal veins, sedimentary rocks, coal beds", "Earth", "Golden iron sulfide for structure, spark, and discernment."],
    ["galena", "Galena", ["Lead sulfide"], "Sulfide", "PbS", "Cubic", "2.5", "Metallic", "Lead gray", "Perfect cubic cleavage", "Cubes, massive ore", ["#4b5563", "#9ca3af", "#1f2937"], ["Missouri, USA", "England", "Australia", "Germany"], "Hydrothermal lead-zinc veins", "Metal", "Heavy cubic sulfide for caution, density, and mineral responsibility."],
    ["native-copper", "Native Copper", ["Copper"], "Native element", "Cu", "Cubic", "2.5-3", "Metallic", "Copper red", "None", "Dendritic masses, wires, sheets", ["#b45309", "#f97316", "#7c2d12"], ["Michigan, USA", "Chile", "Bolivia", "Namibia"], "Native copper deposits and oxidized copper zones", "Fire", "Conductive native metal for warmth, circulation, and Earth electricity."],
    ["gold", "Gold", ["Native gold"], "Native element", "Au", "Cubic", "2.5-3", "Metallic", "Gold yellow", "None", "Nuggets, wires, grains, dendrites", ["#facc15", "#fff1a8", "#9a6b00"], ["California, USA", "Australia", "South Africa", "Canada"], "Hydrothermal veins and placer deposits", "Earth", "Native gold for value, solar center, and incorruptible shine."],
    ["silver", "Silver", ["Native silver"], "Native element", "Ag", "Cubic", "2.5-3", "Metallic", "Silver white", "None", "Wires, plates, dendrites", ["#d1d5db", "#ffffff", "#737373"], ["Mexico", "Canada", "Germany", "Nevada, USA"], "Hydrothermal silver deposits and secondary enrichment", "Metal", "Native silver for reflection, receptivity, and moonlit refinement."],
    ["jadeite", "Jadeite", ["Jade"], "Silicate", "NaAlSi2O6", "Monoclinic", "6.5-7", "Vitreous to greasy", "White", "Good but hidden by toughness", "Massive granular aggregates", ["#58a67c", "#d6f5dc", "#174f38"], ["Myanmar", "Guatemala", "Japan", "California, USA"], "High-pressure metamorphic rocks", "Wood", "Tough jade pyroxene for cultivated vitality and smooth strength."],
    ["nephrite", "Nephrite", ["Jade"], "Silicate", "Ca2(Mg,Fe)5Si8O22(OH)2", "Monoclinic", "6-6.5", "Vitreous to greasy", "White", "Splintery fracture; amphibole cleavage", "Felted fibrous masses", ["#6f9f74", "#cfe8c8", "#2f5d3d"], ["China", "British Columbia, Canada", "New Zealand", "Russia"], "Metamorphic tremolite-actinolite deposits", "Wood", "Fibrous jade amphibole for resilience, protection, and ancestral craft."],
    ["peridot", "Peridot", ["Gem olivine"], "Silicate", "(Mg,Fe)2SiO4", "Orthorhombic", "6.5-7", "Vitreous", "White", "Poor", "Granular crystals, nodules", ["#84cc16", "#bef264", "#3f6212"], ["Arizona, USA", "Pakistan", "Myanmar", "Egypt"], "Mantle-derived basalt, peridotite, and some meteorites", "Wood", "Mantle-green olivine for renewal, clarity, and Earth-deep growth."],
    ["tanzanite", "Tanzanite", ["Blue zoisite"], "Silicate", "Ca2Al3(SiO4)3(OH)", "Orthorhombic", "6-7", "Vitreous", "White", "Perfect cleavage", "Prismatic crystals, gem rough", ["#4f46e5", "#8b5cf6", "#312e81"], ["Merelani Hills, Tanzania"], "Merelani Hills, Tanzania", "Fire", "Blue-violet zoisite for transformation, authenticity, and the heart of LAPIDIS."],
    ["larimar", "Larimar", ["Blue pectolite"], "Silicate", "NaCa2Si3O8(OH)", "Triclinic", "4.5-5", "Silky to vitreous", "White", "Perfect", "Massive blue pectolite in basalt cavities", ["#6fd3e8", "#bdefff", "#1d7890"], ["Dominican Republic"], "Bahoruco region, Dominican Republic", "Water", "Ocean-blue pectolite for calm speech, emotional flow, and throat clarity."],
    ["kyanite", "Kyanite", ["Disthene"], "Silicate", "Al2SiO5", "Triclinic", "4.5-7 directional", "Vitreous to pearly", "White", "Perfect", "Bladed crystals", ["#1d4ed8", "#93c5fd", "#0f172a"], ["Nepal", "Brazil", "Switzerland", "North Carolina, USA"], "High-pressure metamorphic rocks", "Water", "Bladed aluminum silicate for alignment, direction, and blue clarity."],
    ["rhodochrosite", "Rhodochrosite", ["Inca rose"], "Carbonate", "MnCO3", "Trigonal", "3.5-4", "Vitreous to pearly", "White", "Perfect rhombohedral cleavage", "Banded masses, rhombohedra, stalactites", ["#ec4899", "#f9a8d4", "#7f1d46"], ["Argentina", "Colorado, USA", "South Africa", "Peru"], "Hydrothermal manganese deposits", "Fire", "Pink manganese carbonate for emotional warmth and brave tenderness."],
    ["rhodonite", "Rhodonite", ["Manganese silicate"], "Silicate", "MnSiO3", "Triclinic", "5.5-6.5", "Vitreous", "White", "Perfect in two directions", "Massive pink material, tabular crystals", ["#d9468f", "#f0a3bf", "#2d1b24"], ["Russia", "Australia", "Massachusetts, USA", "Sweden"], "Metamorphic manganese deposits", "Fire", "Pink-black silicate for repair, compassion, and emotional structure."],
    ["moldavite", "Moldavite", ["Tektite"], "Natural glass", "Silica-rich impact glass", "Amorphous", "5.5", "Vitreous", "White", "None", "Etched green glass forms", ["#315c2b", "#6aa84f", "#142b17"], ["Czech Republic"], "Central European strewn field from meteorite impact", "Wood", "Impact glass for radical transformation and the left-palm suit socket."],
    ["painite", "Painite", ["Rare borate"], "Borate", "CaZrAl9O15(BO3)", "Hexagonal", "8", "Vitreous", "White", "Poor", "Elongated hexagonal crystals", ["#5a1616", "#b91c1c", "#2b0909"], ["Mogok Valley, Myanmar"], "Mogok Valley, Myanmar", "Fire", "Rare red-brown borate for the right shoulder pauldron and the courage to be seen."],
    ["alexandrite", "Alexandrite", ["Color-change chrysoberyl"], "Oxide", "BeAl2O4 colored by chromium", "Orthorhombic", "8.5", "Vitreous", "White", "Distinct to poor", "Tabular crystals, cyclic twins", ["#0f7a5f", "#8b1e3f", "#d8f3dc"], ["Ural Mountains, Russia", "Brazil", "Sri Lanka", "Tanzania"], "Ural Mountains, Russia", "Wood", "Color-change chrysoberyl for vision, duality, and the left-eye visor."],
    ["spinel", "Spinel", ["Magnesium aluminate"], "Oxide", "MgAl2O4", "Cubic", "8", "Vitreous", "White", "None", "Octahedral crystals, rounded alluvial grains", ["#ef4444", "#7c3aed", "#1f2937"], ["Myanmar", "Sri Lanka", "Tanzania", "Vietnam"], "Marble-hosted and alluvial gem deposits", "Fire", "Brilliant cubic oxide for resilience, hidden nobility, and the flame that does not need to imitate ruby."],
    ["zircon", "Zircon", ["Hyacinth", "Jacinth"], "Silicate", "ZrSiO4", "Tetragonal", "7.5", "Adamantine to vitreous", "White", "Poor", "Tetragonal prisms, grains in heavy mineral sands", ["#c084fc", "#f59e0b", "#e0f2fe"], ["Cambodia", "Sri Lanka", "Australia", "Tanzania"], "Ancient igneous and metamorphic accessory mineral grains", "Metal", "Time-bearing zircon for memory, radiance, and the deep archive of the Earth."],
    ["chrysoberyl", "Chrysoberyl", ["Cat's eye chrysoberyl"], "Oxide", "BeAl2O4", "Orthorhombic", "8.5", "Vitreous", "White", "Distinct to poor", "Tabular crystals, cyclic twins, alluvial pebbles", ["#c9a227", "#d9f99d", "#6b4f16"], ["Sri Lanka", "Brazil", "Madagascar", "India"], "Pegmatitic, metamorphic, and alluvial deposits", "Wood", "Hard golden-green oxide for alert vision, disciplined growth, and the eye that learns to track subtle change."],
    ["iolite", "Iolite", ["Cordierite", "Water sapphire"], "Silicate", "Mg2Al4Si5O18", "Orthorhombic", "7-7.5", "Vitreous", "White", "Poor", "Short prismatic crystals, massive grains", ["#3344aa", "#7c8cff", "#2f235f"], ["India", "Sri Lanka", "Madagascar", "Tanzania"], "Metamorphic rocks and gem gravels", "Water", "Pleochroic blue cordierite for navigation, orientation, and the inner compass that changes color as you turn."],
    ["sugilite", "Sugilite", ["Luvulite"], "Silicate", "KNa2(Fe,Mn,Al)2Li3Si12O30", "Hexagonal", "5.5-6.5", "Vitreous", "White", "Poor", "Massive purple material, rare crystals", ["#5b21b6", "#a855f7", "#2e1065"], ["South Africa", "Japan", "Canada"], "Manganese-rich metamorphic deposits", "Water", "Purple lithium-bearing silicate for spiritual endurance, deep protection, and the courage to keep the inner light intact."],
    ["charoite", "Charoite", ["Charoite rock"], "Silicate", "Complex hydrated potassium calcium silicate", "Monoclinic", "5-6", "Vitreous to pearly", "White", "Splintery fracture", "Fibrous swirling masses", ["#7e22ce", "#c084fc", "#4c1d95"], ["Sakha Republic, Russia"], "Charo River region, Russia", "Water", "Swirling purple silicate for transformation, dreamlike courage, and the strange beauty of becoming unrecognizable to your old fear."],
    ["lepidolite", "Lepidolite", ["Lithium mica"], "Silicate", "K(Li,Al)3(Si,Al)4O10(F,OH)2", "Monoclinic", "2.5-3.5", "Pearly", "White", "Perfect basal cleavage", "Scaly mica masses, books, plates", ["#c084fc", "#f0abfc", "#7e4a9e"], ["Brazil", "Madagascar", "California, USA", "Czech Republic"], "Lithium-rich pegmatites", "Water", "Lilac mica for nervous-system softness, layered calm, and the permission to unclench one thin sheet at a time."],
    ["amazonite", "Amazonite", ["Green microcline"], "Silicate", "KAlSi3O8", "Triclinic", "6-6.5", "Vitreous", "White", "Perfect cleavage in two directions", "Blocky feldspar crystals, massive pieces", ["#2dd4bf", "#99f6e4", "#0f766e"], ["Colorado, USA", "Russia", "Madagascar", "Brazil"], "Granitic pegmatites", "Wood", "Blue-green feldspar for honest speech, creative flow, and the calming strength of color held inside structure."],
    ["unakite", "Unakite", ["Epidote granite"], "Rock", "Epidote, pink feldspar, and quartz", "Composite rock", "6-7", "Granular", "White", "Variable", "Massive mottled rock", ["#3f8f4f", "#f4a6a6", "#e5e7eb"], ["North Carolina, USA", "Virginia, USA", "South Africa", "Brazil"], "Metamorphosed granite and altered feldspar-rich rocks", "Wood", "Green-and-pink rock for patient repair, heart-root growth, and the slow integration of what once looked mismatched."],
    ["serpentine", "Serpentine", ["Antigorite", "Lizardite"], "Silicate", "Mg3Si2O5(OH)4 group", "Monoclinic/orthorhombic group", "2.5-5.5", "Waxy to silky", "White", "Variable", "Massive, fibrous, platy material", ["#6b8f3a", "#b4d29a", "#263f1e"], ["Italy", "California, USA", "New Zealand", "Pakistan"], "Hydrated ultramafic rocks", "Wood", "Waxy green magnesium silicate for shedding old skins, Earth-body renewal, and careful respect for fibrous forms."],
    ["prehnite", "Prehnite", ["Cape emerald"], "Silicate", "Ca2Al2Si3O10(OH)2", "Orthorhombic", "6-6.5", "Vitreous to pearly", "White", "Distinct", "Botryoidal crusts, tabular crystals", ["#b7e77c", "#e3ffd1", "#6b9b3f"], ["South Africa", "Australia", "New Jersey, USA", "Mali"], "Basalt cavities and low-grade metamorphic environments", "Wood", "Soft green calcium aluminum silicate for preparation, quiet knowing, and the feeling of a garden before rain."],
    ["epidote", "Epidote", ["Pistacite"], "Silicate", "Ca2Al2(Fe3+;Al)(SiO4)(Si2O7)O(OH)", "Monoclinic", "6-7", "Vitreous", "White to gray", "Perfect", "Prismatic crystals, granular masses", ["#4d7c0f", "#84cc16", "#2f4f0f"], ["Austria", "Pakistan", "Norway", "Alaska, USA"], "Metamorphic rocks and altered igneous environments", "Wood", "Pistachio-green silicate for amplification, growth, and learning whether the field is feeding what you truly want."],
    ["dioptase", "Dioptase", ["Emerald copper"], "Silicate", "CuSiO3.H2O", "Trigonal", "5", "Vitreous", "Green", "Perfect rhombohedral cleavage", "Short emerald-green crystals", ["#00875a", "#00c781", "#063f2d"], ["Kazakhstan", "Namibia", "Democratic Republic of Congo", "Arizona, USA"], "Oxidized copper deposits in arid zones", "Wood", "Intense copper-green silicate for heart truth, grief release, and the bright edge where beauty and fragility meet."],
    ["diopside", "Diopside", ["Chrome diopside"], "Silicate", "CaMgSi2O6", "Monoclinic", "5.5-6.5", "Vitreous", "White to pale green", "Good in two directions", "Prismatic crystals, granular masses", ["#0f8f4f", "#7ddf8e", "#1f3b22"], ["Russia", "Pakistan", "Italy", "Canada"], "Metamorphic rocks, skarns, and ultramafic environments", "Wood", "Green pyroxene for fresh perception, body intelligence, and the growth that comes from minerals formed under pressure."],
    ["apophyllite", "Apophyllite", ["Fluorapophyllite"], "Silicate", "KCa4Si8O20(F,OH).8H2O", "Tetragonal", "4.5-5", "Vitreous to pearly", "White", "Perfect basal cleavage", "Pyramidal crystals, clusters in basalt cavities", ["#dff7ff", "#ffffff", "#9bd7d7"], ["India", "Brazil", "Iceland", "New Jersey, USA"], "Zeolite-bearing basalt cavities", "Metal", "Clear watery silicate for breath, spacious perception, and the crystalline hush after the mind stops grabbing."],
    ["stilbite", "Stilbite", ["Zeolite"], "Silicate", "NaCa4Al9Si27O72.28H2O approx.", "Monoclinic", "3.5-4", "Pearly to vitreous", "White", "Perfect", "Sheaf-like crystals, bow ties, sprays", ["#f6d6c8", "#fff1e6", "#c99789"], ["India", "Iceland", "New Jersey, USA", "Scotland"], "Basalt cavities with zeolite minerals", "Earth", "Gentle zeolite sheaves for rest, receptivity, and the soft architecture of mineral water held in stone."],
    ["staurolite", "Staurolite", ["Fairy cross"], "Silicate", "(Fe,Mg)2Al9Si4O23(O,OH)", "Monoclinic", "7-7.5", "Vitreous to resinous", "White to gray", "Poor", "Prismatic crystals, cross twins", ["#5c3a21", "#8b5a2b", "#2f1f14"], ["Georgia, USA", "Russia", "France", "Switzerland"], "Medium-grade metamorphic rocks", "Earth", "Cross-twinned metamorphic silicate for protection, endurance, and the way pressure can make a symbol out of structure."],
    ["andalusite", "Andalusite", ["Chiastolite"], "Silicate", "Al2SiO5", "Orthorhombic", "6.5-7.5", "Vitreous", "White", "Good", "Prismatic crystals, cross-patterned chiastolite", ["#7c4a2d", "#d4a373", "#2f2018"], ["Spain", "Brazil", "Australia", "California, USA"], "Contact and regional metamorphic rocks", "Earth", "Aluminum silicate of thresholds for grounded choice, inner crossroads, and the courage to hold several directions without splitting."],
    ["dumortierite", "Dumortierite", ["Blue borosilicate"], "Borosilicate", "Al7BO3(SiO4)3O3", "Orthorhombic", "7-8.5", "Vitreous", "White", "Poor", "Fibrous masses, prismatic crystals", ["#1e40af", "#6d8ee6", "#0f1f52"], ["Brazil", "France", "Madagascar", "Nevada, USA"], "High-temperature aluminum-rich metamorphic rocks", "Water", "Blue borosilicate for disciplined patience, mental order, and the calm strength to learn without rushing."],
    ["benitoite", "Benitoite", ["California state gem"], "Silicate", "BaTiSi3O9", "Hexagonal", "6-6.5", "Vitreous", "White", "Poor", "Blue triangular crystals", ["#2563eb", "#93c5fd", "#1e1b4b"], ["San Benito County, California, USA"], "San Benito County, California, USA", "Water", "Rare blue barium titanium silicate for wonder, precision, and the electric feeling of discovering a world-class secret close to home."],
    ["kunzite", "Kunzite", ["Pink spodumene"], "Silicate", "LiAlSi2O6", "Monoclinic", "6.5-7", "Vitreous", "White", "Perfect cleavage", "Long striated prismatic crystals", ["#f0a6ca", "#ffd6eb", "#b85c8c"], ["Afghanistan", "Brazil", "California, USA", "Madagascar"], "Lithium-rich pegmatites", "Fire", "Pink spodumene for tender courage, heart-softening, and the long crystal beam of love that still needs careful handling."],
    ["hiddenite", "Hiddenite", ["Green spodumene"], "Silicate", "LiAlSi2O6 colored by chromium", "Monoclinic", "6.5-7", "Vitreous", "White", "Perfect cleavage", "Prismatic crystals, cleavage pieces", ["#16a34a", "#86efac", "#14532d"], ["North Carolina, USA", "Brazil", "Afghanistan", "Madagascar"], "Lithium-rich pegmatites", "Wood", "Green spodumene for hidden growth, heart intelligence, and the preciousness that appears when the field is split open carefully."],
    ["scapolite", "Scapolite", ["Wernerite"], "Silicate", "Na4Al3Si9O24Cl to Ca4Al6Si6O24CO3 series", "Tetragonal", "5-6", "Vitreous", "White", "Distinct", "Prismatic crystals, massive grains", ["#f9e79f", "#c084fc", "#ffffff"], ["Tanzania", "Myanmar", "Canada", "Madagascar"], "Metamorphic rocks and altered igneous rocks", "Earth", "Variable framework silicate for responsibility, problem-solving, and the quiet work of turning mixed conditions into order."],
    ["vesuvianite", "Vesuvianite", ["Idocrase"], "Silicate", "Ca10(Mg,Fe)2Al4(SiO4)5(Si2O7)2(OH,F)4", "Tetragonal", "6.5", "Vitreous to resinous", "White", "Poor", "Prismatic crystals, massive material", ["#6b8e23", "#b5a642", "#2f3d18"], ["Italy", "Canada", "Pakistan", "California, USA"], "Skarns and contact metamorphic rocks", "Wood", "Skarn-born green silicate for integration, mature growth, and the alchemy of heat meeting stone."],
    ["grossular-garnet", "Grossular Garnet", ["Tsavorite", "Hessonite"], "Silicate", "Ca3Al2(SiO4)3", "Cubic", "6.5-7.5", "Vitreous", "White", "None", "Dodecahedra, massive grains", ["#16a34a", "#f97316", "#fef3c7"], ["Tanzania", "Kenya", "Sri Lanka", "Canada"], "Metamorphic rocks and skarns", "Wood", "Calcium aluminum garnet for nourishment, green vitality, and the many colors of growth held inside one cubic family."],
    ["almandine-garnet", "Almandine Garnet", ["Almandite"], "Silicate", "Fe3Al2(SiO4)3", "Cubic", "7-7.5", "Vitreous", "White", "None", "Dodecahedral crystals, grains in schist", ["#5b0f1b", "#9f1239", "#2a0710"], ["India", "Sri Lanka", "Austria", "Idaho, USA"], "Metamorphic mica schists and alluvial deposits", "Fire", "Iron aluminum garnet for deep endurance, devotion, and the ember that keeps its shape through pressure."],
    ["demantoid", "Demantoid Garnet", ["Green andradite"], "Silicate", "Ca3Fe2(SiO4)3", "Cubic", "6.5-7", "Adamantine", "White", "None", "Dodecahedra, rounded grains", ["#2dd14f", "#b6ff6b", "#1f5f2a"], ["Russia", "Namibia", "Madagascar", "Italy"], "Serpentinized and skarn-related deposits", "Wood", "Diamond-bright green garnet for agile vision, refined growth, and the flash of intelligence in the living field."],
    ["vanadinite", "Vanadinite", ["Lead chlorovanadate"], "Phosphate/vanadate", "Pb5(VO4)3Cl", "Hexagonal", "3-4", "Resinous to adamantine", "Yellow-brown", "None", "Hexagonal barrels and crusts", ["#b91c1c", "#f97316", "#7c2d12"], ["Morocco", "Arizona, USA", "Mexico", "Namibia"], "Oxidized lead deposits in arid environments", "Fire", "Red-orange vanadate for disciplined vitality, mineral caution, and the spark that must be respected because it carries lead."],
    ["wulfenite", "Wulfenite", ["Lead molybdate"], "Molybdate", "PbMoO4", "Tetragonal", "2.5-3", "Resinous to adamantine", "White", "Distinct", "Thin square plates, tabular crystals", ["#f97316", "#facc15", "#b45309"], ["Arizona, USA", "Mexico", "Austria", "Morocco"], "Oxidized lead deposits", "Fire", "Glowing lead molybdate for solar geometry, fragile brilliance, and the lesson that beauty sometimes arrives as a thin plate of caution."],
    ["smithsonite", "Smithsonite", ["Zinc carbonate"], "Carbonate", "ZnCO3", "Trigonal", "4-4.5", "Vitreous to pearly", "White", "Perfect rhombohedral cleavage", "Botryoidal masses, crusts, rhombohedra", ["#7dd3fc", "#f9a8d4", "#e5e7eb"], ["Namibia", "Mexico", "Greece", "New Mexico, USA"], "Oxidized zinc deposits", "Water", "Soft zinc carbonate for soothing edges, gentle repair, and the pearl-like quiet of a mineral that grows after ore has weathered."],
    ["aragonite", "Aragonite", ["Aragonite cluster"], "Carbonate", "CaCO3", "Orthorhombic", "3.5-4", "Vitreous to resinous", "White", "Distinct", "Pseudohexagonal twins, radiating clusters", ["#c47f3f", "#f5d0a9", "#7c3f1d"], ["Spain", "Morocco", "Mexico", "Austria"], "Evaporites, caves, hot springs, and biological shells", "Earth", "Orthorhombic calcium carbonate for branching stability, Earth architecture, and the many directions a center can grow."],
    ["cavansite", "Cavansite", ["Blue calcium vanadium silicate"], "Silicate", "Ca(VO)Si4O10.4H2O", "Orthorhombic", "3-4", "Vitreous", "Bluish white", "Good", "Blue radiating crystal sprays", ["#0284c7", "#38bdf8", "#0f172a"], ["Pune, India", "Oregon, USA"], "Basalt cavities with zeolite minerals", "Water", "Electric blue vanadium silicate for sudden insight, bright communication, and the little burst of sky hidden inside dark basalt."],
    ["shattuckite", "Shattuckite", ["Copper silicate"], "Silicate", "Cu5(SiO3)4(OH)2", "Orthorhombic", "3.5", "Silky to vitreous", "Pale blue", "Good", "Fibrous masses, sprays, botryoidal crusts", ["#075985", "#0ea5e9", "#083344"], ["Arizona, USA", "Namibia", "Democratic Republic of Congo", "Greece"], "Oxidized copper deposits", "Water", "Deep blue copper silicate for clear speech, intuitive listening, and the voice that feels carried by mineral water."],
    ["eudialyte", "Eudialyte", ["Complex zirconosilicate"], "Silicate", "Complex Na-Ca-Fe-Zr silicate", "Trigonal", "5-5.5", "Vitreous", "White", "Poor", "Massive red material, rare crystals", ["#9f1239", "#475569", "#fca5a5"], ["Russia", "Greenland", "Canada"], "Alkaline igneous complexes", "Fire", "Complex red zirconosilicate for heart courage, intricate chemistry, and the willingness to be made of many parts without losing center."],
    ["nuummite", "Nuummite", ["Anthophyllite-gedrite rock"], "Rock", "Amphibole-rich metamorphic rock", "Orthorhombic amphiboles", "5.5-6", "Vitreous to silky", "Gray", "Good amphibole cleavage", "Dark rock with iridescent flashes", ["#111827", "#b45309", "#64748b"], ["Greenland"], "Nuuk region, Greenland", "Water", "Ancient dark amphibole rock for deep time, hidden flash, and the shadowed places where gold-green light only appears when you move."],
    ["astrophyllite", "Astrophyllite", ["Star leaf"], "Silicate", "Complex K-Na-Fe-Ti silicate", "Triclinic", "3-4", "Pearly to metallic", "Golden brown", "Perfect", "Radiating blades in matrix", ["#b45309", "#f59e0b", "#1f2937"], ["Russia", "Norway", "Greenland", "Colorado, USA"], "Alkaline igneous rocks and pegmatites", "Fire", "Golden bladed titanium silicate for star-pattern recognition, self-revelation, and the courage to see the hidden geometry of your becoming."],
    ["phenakite", "Phenakite", ["Phenacite"], "Silicate", "Be2SiO4", "Trigonal", "7.5-8", "Vitreous", "White", "Poor", "Rhombohedral crystals, prismatic crystals", ["#f8fafc", "#dbeafe", "#a3a3a3"], ["Russia", "Brazil", "Myanmar", "Colorado, USA"], "Pegmatites and mica schists", "Metal", "Clear beryllium silicate for high clarity, precise light, and the rare feeling of thought becoming almost transparent."],
    ["danburite", "Danburite", ["Calcium borosilicate"], "Borosilicate", "CaB2Si2O8", "Orthorhombic", "7-7.5", "Vitreous", "White", "Poor", "Prismatic crystals, wedge terminations", ["#fff7ed", "#ffffff", "#fbcfe8"], ["Mexico", "Myanmar", "Japan", "Connecticut, USA"], "Pegmatites and metamorphic rocks", "Metal", "Clear to honey borosilicate for gentle radiance, heart-bright precision, and the clean lift of a crystal that does not need to shout."],
    ["goshenite", "Goshenite", ["Colorless beryl"], "Silicate", "Be3Al2Si6O18", "Hexagonal", "7.5-8", "Vitreous", "White", "Poor basal cleavage", "Hexagonal prisms", ["#f8fafc", "#ffffff", "#cbd5e1"], ["Massachusetts, USA", "Brazil", "Pakistan", "Madagascar"], "Pegmatites", "Metal", "Colorless beryl for uncluttered perception, clean structure, and the crystalline blank page before color chooses its path."],
    ["rutile", "Rutile", ["Titanium dioxide"], "Oxide", "TiO2", "Tetragonal", "6-6.5", "Adamantine to metallic", "Pale brown", "Good", "Needles, prisms, sprays, inclusions in quartz", ["#8b4513", "#d97706", "#111827"], ["Brazil", "Switzerland", "Australia", "Georgia, USA"], "High-temperature metamorphic and igneous environments", "Fire", "Titanium oxide needles for directed light, golden threads, and the way a tiny inclusion can turn an ordinary crystal into a map of lightning."],
    ["jet", "Jet", ["Lignite gem"], "Organic gem", "Compact fossil wood", "Amorphous organic material", "2.5-4", "Waxy to dull", "Brown", "Conchoidal fracture", "Lightweight black masses and carved pieces", ["#050505", "#1f1f1f", "#4b5563"], ["Whitby, England", "Spain", "Turkey", "United States"], "Fossilized driftwood in sedimentary deposits", "Water", "Black fossil wood for mourning, protection, and the deep quiet of grief transformed into polish."],
    ["pearl", "Pearl", ["Nacre gem"], "Organic gem", "Aragonite and conchiolin", "Orthorhombic aragonite platelets", "2.5-4.5", "Pearly", "White", "Layered organic structure", "Spherical to baroque nacre bodies", ["#fff7ed", "#f8fafc", "#fbcfe8"], ["Japan", "China", "Australia", "French Polynesia"], "Biogenic nacre grown by mollusks", "Metal", "Living nacre for softness, protection, and the way irritation can be layered into moonlit beauty."],
    ["coral", "Coral", ["Precious coral"], "Organic gem", "Calcium carbonate skeleton", "Biogenic carbonate", "3-4", "Dull to vitreous when polished", "White", "None", "Branching organic skeletons", ["#ef4444", "#fb7185", "#fca5a5"], ["Mediterranean", "Japan", "Taiwan", "Pacific regions"], "Marine coral skeleton material", "Fire", "Ocean-born red carbonate for life-force, ancestral sea memory, and the reminder that structure can be built by countless tiny lives."],
    ["howlite", "Howlite", ["White borate"], "Borate", "Ca2B5SiO9(OH)5", "Monoclinic", "3.5", "Subvitreous", "White", "None", "Porous white nodules with gray veining", ["#f8fafc", "#d1d5db", "#6b7280"], ["California, USA", "Canada", "Turkey", "Germany"], "Evaporite borate deposits", "Metal", "White veined borate for pause, patience, and the quiet discipline of calming the mind before it hardens into reaction."],
    ["magnesite", "Magnesite", ["White buffalo style material"], "Carbonate", "MgCO3", "Trigonal", "3.5-4.5", "Vitreous to dull", "White", "Perfect rhombohedral cleavage", "Massive, nodular, earthy material", ["#f8fafc", "#d9d9d9", "#6b7280"], ["Austria", "Brazil", "China", "Nevada, USA"], "Altered ultramafic rocks and sedimentary deposits", "Earth", "White magnesium carbonate for simplicity, body calm, and the soft mineral center that asks less noise from the nervous system."],
    ["angelite", "Angelite", ["Anhydrite"], "Sulfate", "CaSO4", "Orthorhombic", "3-3.5", "Vitreous to pearly", "White", "Perfect", "Massive blue anhydrite", ["#93c5fd", "#dbeafe", "#64748b"], ["Peru", "Mexico", "Poland", "Germany"], "Evaporite deposits; anhydrous gypsum relative", "Metal", "Blue anhydrite for breath, quiet assurance, and the delicate sky-color that asks to be kept dry and handled gently."],
    ["barite", "Barite", ["Baryte"], "Sulfate", "BaSO4", "Orthorhombic", "3-3.5", "Vitreous to pearly", "White", "Perfect", "Tabular crystals, roses, massive heavy pieces", ["#f8fafc", "#facc15", "#94a3b8"], ["Morocco", "Oklahoma, USA", "England", "China"], "Hydrothermal veins and sedimentary deposits", "Earth", "Heavy barium sulfate for density, anchoring, and the strange lesson that light colors can still carry real weight."],
    ["scheelite", "Scheelite", ["Calcium tungstate"], "Tungstate", "CaWO4", "Tetragonal", "4.5-5", "Vitreous to adamantine", "White", "Distinct", "Dipyramidal crystals, massive grains, fluorescent ore", ["#f8fafc", "#facc15", "#93c5fd"], ["China", "Austria", "Nevada, USA", "Australia"], "Skarns, hydrothermal veins, and tungsten deposits", "Metal", "Calcium tungstate for hidden fluorescence, practical precision, and the secret glow that only appears when the right light asks the right question."],
    ["cinnabar", "Cinnabar", ["Mercury sulfide"], "Sulfide", "HgS", "Trigonal", "2-2.5", "Adamantine to dull", "Scarlet", "Perfect", "Granular masses, rhombohedral crystals", ["#b91c1c", "#ef4444", "#4a0505"], ["Spain", "China", "California, USA", "Italy"], "Low-temperature hydrothermal mercury deposits", "Fire", "Scarlet mercury sulfide for color, caution, and the powerful lesson that not every beautiful red stone belongs in the hand."],
    ["realgar", "Realgar", ["Ruby sulfur"], "Sulfide", "As4S4", "Monoclinic", "1.5-2", "Resinous", "Orange-red", "Good", "Prismatic crystals, granular masses", ["#dc2626", "#f97316", "#7f1d1d"], ["China", "Romania", "Turkey", "Nevada, USA"], "Low-temperature hydrothermal deposits", "Fire", "Orange arsenic sulfide for warning, transformation, and the boundary between fascination and wise distance."],
    ["orpiment", "Orpiment", ["King's yellow"], "Sulfide", "As2S3", "Monoclinic", "1.5-2", "Resinous to pearly", "Yellow", "Perfect", "Foliated masses, prismatic crystals", ["#facc15", "#f59e0b", "#7c2d12"], ["China", "Turkey", "Peru", "Nevada, USA"], "Low-temperature hydrothermal arsenic deposits", "Earth", "Golden arsenic sulfide for caution, pigment memory, and the knowledge that Earth can make beauty too dangerous to touch casually."],
    ["celestine", "Celestine", ["Celestite"], "Sulfate", "SrSO4", "Orthorhombic", "3-3.5", "Vitreous to pearly", "White", "Perfect", "Tabular crystals, geodes, nodules", ["#8bc8ff", "#dbeafe", "#ffffff"], ["Madagascar", "Sicily, Italy", "Ohio, USA", "Poland"], "Sedimentary evaporites and cavity fillings", "Metal", "Sky-blue strontium sulfate for spacious breath, gentle structure, and the calm geometry of a horizon held inside crystal."],
    ["halite", "Halite", ["Rock salt"], "Halide", "NaCl", "Cubic", "2-2.5", "Vitreous", "White", "Perfect cubic cleavage", "Cubes, hopper crystals, granular beds", ["#ffffff", "#f8b4d9", "#7dd3fc"], ["Poland", "Pakistan", "Utah, USA", "Bolivia"], "Evaporite basins and saline lakes", "Water", "Cubic salt for preservation, dissolution, taste, and the ancient conversation between ocean, body, and stone."],
    ["sylvite", "Sylvite", ["Sylvine"], "Halide", "KCl", "Cubic", "2", "Vitreous", "White", "Perfect cubic cleavage", "Cubes, granular evaporite masses", ["#f8fafc", "#fb7185", "#f4a261"], ["Germany", "Canada", "Russia", "New Mexico, USA"], "Potash-rich evaporite deposits", "Fire", "Potassium chloride for vivid salt chemistry, warm color, and the mineral lesson that familiar ions can build a very different body."],
    ["sulfur", "Native Sulfur", ["Sulphur"], "Native element", "S", "Orthorhombic", "1.5-2.5", "Resinous", "White to pale yellow", "Poor", "Dipyramidal crystals, crusts, massive deposits", ["#ffe600", "#fff36b", "#a86800"], ["Sicily, Italy", "Bolivia", "Indonesia", "Utah, USA"], "Volcanic fumaroles, salt domes, and sedimentary deposits", "Fire", "Elemental yellow sulfur for volcanic breath, transformation, and the sharp brightness of chemistry close to the surface."],
    ["graphite", "Graphite", ["Plumbago"], "Native element", "C", "Hexagonal", "1-2", "Metallic to earthy", "Black", "Perfect basal cleavage", "Flaky masses, foliated crystals, earthy seams", ["#111827", "#475569", "#94a3b8"], ["Sri Lanka", "Madagascar", "Canada", "New York, USA"], "Carbon-rich metamorphic rocks and hydrothermal veins", "Metal", "Soft crystalline carbon for mark-making, conductivity, and the profound contrast between graphite darkness and diamond light."],
    ["bismuth", "Native Bismuth", ["Bismuth"], "Native element", "Bi", "Trigonal", "2-2.5", "Metallic", "Silver white", "Perfect", "Massive grains and rare hopper-like crystals", ["#e879f9", "#22d3ee", "#facc15"], ["Bolivia", "Germany", "Australia", "Canada"], "Hydrothermal veins and granitic pegmatites", "Metal", "Heavy native metal for ordered steps, spectral tarnish, and the meeting of strict geometry with unexpected rainbow color."],
    ["platinum", "Native Platinum", ["Platinum"], "Native element", "Pt", "Cubic", "3.5-4.5", "Metallic", "Steel gray", "None", "Nuggets, grains, flakes", ["#e5e7eb", "#94a3b8", "#ffffff"], ["South Africa", "Russia", "Canada", "Colombia"], "Ultramafic igneous bodies and placer deposits", "Metal", "Dense noble metal for endurance, catalytic transformation, and quiet value that does not need golden color to announce itself."],
    ["chalcopyrite", "Chalcopyrite", ["Copper pyrite"], "Sulfide", "CuFeS2", "Tetragonal", "3.5-4", "Metallic", "Greenish black", "Poor", "Tetrahedral crystals, massive ore, iridescent tarnish", ["#d6a514", "#22c55e", "#7c3aed"], ["Peru", "Mexico", "Canada", "Arizona, USA"], "Hydrothermal veins, porphyry copper deposits, and skarns", "Earth", "Brassy copper iron sulfide for ore literacy, iridescent change, and the practical Earth knowledge hidden beneath false-gold shine."],
    ["bornite", "Bornite", ["Peacock ore"], "Sulfide", "Cu5FeS4", "Orthorhombic", "3", "Metallic", "Grayish black", "Poor", "Massive grains and rare crystals with colorful tarnish", ["#7c3aed", "#0891b2", "#d946ef"], ["Kazakhstan", "Chile", "Montana, USA", "Mexico"], "Copper ore deposits and hydrothermal veins", "Water", "Copper iron sulfide for peacock color, transformation at the surface, and the truth that oxidation can reveal rather than merely diminish."],
    ["sphalerite", "Sphalerite", ["Zinc blende"], "Sulfide", "ZnS", "Cubic", "3.5-4", "Adamantine to resinous", "Pale brown", "Perfect dodecahedral cleavage", "Tetrahedra, masses, complex twins", ["#f59e0b", "#7c2d12", "#fde68a"], ["Spain", "Mexico", "Tennessee, USA", "Kosovo"], "Hydrothermal lead-zinc deposits", "Earth", "Zinc sulfide for blazing luster, complex cleavage, and the mineral discipline of looking beyond dark color to recognize internal fire."],
    ["molybdenite", "Molybdenite", ["Molybdenum sulfide"], "Sulfide", "MoS2", "Hexagonal", "1-1.5", "Metallic", "Bluish gray", "Perfect basal cleavage", "Flexible foliated plates and rosettes", ["#64748b", "#94a3b8", "#1e293b"], ["Colorado, USA", "Canada", "China", "Norway"], "Porphyry deposits, greisens, and granitic veins", "Metal", "Soft blue-gray sulfide for flexibility, lubrication, and the paradox of a metallic mineral that bends and marks like graphite."],
    ["stibnite", "Stibnite", ["Antimony sulfide"], "Sulfide", "Sb2S3", "Orthorhombic", "2", "Metallic", "Lead gray", "Perfect", "Long bladed crystals and radiating sprays", ["#64748b", "#cbd5e1", "#111827"], ["China", "Japan", "Romania", "Nevada, USA"], "Low-temperature hydrothermal veins", "Metal", "Antimony sulfide blades for exact boundaries, dramatic form, and respectful distance from a beautiful but hazardous mineral."],
    ["arsenopyrite", "Arsenopyrite", ["Mispickel"], "Sulfide", "FeAsS", "Monoclinic", "5.5-6", "Metallic", "Dark gray to black", "Distinct", "Striated prismatic crystals and massive ore", ["#d1d5db", "#6b7280", "#27272a"], ["Germany", "Portugal", "Canada", "South Dakota, USA"], "Hydrothermal veins and metamorphic ore deposits", "Metal", "Iron arsenic sulfide for disciplined identification, sharp metallic form, and the wisdom of treating chemistry as seriously as appearance."],
    ["marcasite", "Marcasite", ["White iron pyrite"], "Sulfide", "FeS2", "Orthorhombic", "6-6.5", "Metallic", "Grayish black", "Distinct", "Cockscomb twins, spear forms, nodules", ["#c0a85a", "#d1d5db", "#3f3f46"], ["France", "England", "Illinois, USA", "Germany"], "Low-temperature sedimentary and hydrothermal settings", "Metal", "Orthorhombic iron sulfide for structural contrast, radiant spear forms, and the instability that distinguishes it from cubic pyrite."],
    ["covellite", "Covellite", ["Indigo copper"], "Sulfide", "CuS", "Hexagonal", "1.5-2", "Metallic", "Lead gray", "Perfect basal cleavage", "Platy crystals, coatings, massive ore", ["#312e81", "#2563eb", "#a855f7"], ["Montana, USA", "Italy", "Serbia", "Peru"], "Secondary enrichment zones in copper deposits", "Water", "Indigo copper sulfide for depth, thin luminous plates, and the blue-violet threshold where ore becomes almost celestial."],
    ["chalcocite", "Chalcocite", ["Copper glance"], "Sulfide", "Cu2S", "Monoclinic", "2.5-3", "Metallic", "Black", "Poor", "Massive ore, prismatic crystals, pseudomorphs", ["#334155", "#64748b", "#0f172a"], ["England", "Namibia", "Arizona, USA", "Chile"], "Primary and secondary copper ore deposits", "Water", "Dark copper sulfide for concentration, resource geology, and the hidden metallic richness carried inside an understated gray body."],
    ["crocoite", "Crocoite", ["Lead chromate"], "Chromate", "PbCrO4", "Monoclinic", "2.5-3", "Adamantine", "Orange-yellow", "Distinct", "Long prismatic crystals and sprays", ["#ff3b16", "#ff8a00", "#7f1d1d"], ["Tasmania, Australia", "Russia", "Brazil"], "Oxidized lead ore deposits", "Fire", "Blazing lead chromate for Cinnabar-level vibrancy, fragile brilliance, and the absolute need for safety to remain part of beauty."],
    ["adamite", "Adamite", ["Zinc arsenate"], "Arsenate", "Zn2AsO4(OH)", "Orthorhombic", "3.5", "Vitreous", "White", "Perfect", "Radiating clusters and botryoidal crusts", ["#d9ff39", "#facc15", "#fff7a3"], ["Mexico", "Greece", "Namibia", "Chile"], "Oxidized zinc ore deposits", "Wood", "Electric yellow-green arsenate for alert perception, fluorescent possibility, and careful study from behind a boundary."],
    ["mimetite", "Mimetite", ["Lead arsenate"], "Arsenate", "Pb5(AsO4)3Cl", "Hexagonal", "3.5-4", "Resinous", "White", "Poor", "Barrel-shaped crystals and botryoidal masses", ["#facc15", "#f97316", "#84cc16"], ["Mexico", "Namibia", "England", "Australia"], "Oxidized lead deposits", "Earth", "Lead arsenate for mimicry, hexagonal order, and the mineralogical lesson that resemblance never replaces chemistry."],
    ["pyromorphite", "Pyromorphite", ["Lead chlorophosphate"], "Phosphate", "Pb5(PO4)3Cl", "Hexagonal", "3.5-4", "Resinous to adamantine", "White", "Poor", "Barrel-shaped crystals and crusts", ["#65d313", "#d7ff3f", "#a16207"], ["Germany", "England", "China", "Pennsylvania, USA"], "Oxidized lead ore deposits", "Wood", "Vivid green lead phosphate for structured growth, ore-zone transformation, and the discipline of admiring dangerous color without casual contact."],
    ["vivianite", "Vivianite", ["Blue iron phosphate"], "Phosphate", "Fe3(PO4)2.8H2O", "Monoclinic", "1.5-2", "Vitreous to pearly", "Colorless to blue", "Perfect", "Bladed crystals and earthy nodules", ["#0f766e", "#2563eb", "#0f172a"], ["Bolivia", "Cameroon", "Germany", "New Jersey, USA"], "Reducing sedimentary environments and phosphate-rich deposits", "Water", "Hydrated iron phosphate for deepening blue, burial chemistry, and the way light can slowly transform a pale crystal into indigo."],
    ["lazulite", "Lazulite", ["Blue phosphate"], "Phosphate", "MgAl2(PO4)2(OH)2", "Monoclinic", "5.5-6", "Vitreous", "White", "Poor", "Pyramidal crystals and massive grains", ["#1d4ed8", "#312e81", "#60a5fa"], ["Austria", "Canada", "Brazil", "Georgia, USA"], "Metamorphic quartzites and pegmatites", "Water", "Deep blue magnesium aluminum phosphate for inward focus, sharp crystal form, and a night-sky blue grounded in metamorphic pressure."],
    ["variscite", "Variscite", ["Utahlite"], "Phosphate", "AlPO4.2H2O", "Orthorhombic", "3.5-4.5", "Waxy to vitreous", "White", "Good", "Nodules, crusts, veins, rare crystals", ["#18a66a", "#79e2a7", "#174f38"], ["Utah, USA", "Nevada, USA", "Germany", "Australia"], "Low-temperature phosphate deposits in cavities and fractures", "Wood", "Hydrated green phosphate for quiet renewal, patterned nodules, and the nourishing calm of color gathered slowly in stone."],
    ["wavellite", "Wavellite", ["Radiating phosphate"], "Phosphate", "Al3(PO4)2(OH,F)3.5H2O", "Orthorhombic", "3.5-4", "Vitreous to pearly", "White", "Perfect", "Radiating spheres, crusts, fibrous aggregates", ["#84cc16", "#facc15", "#e2e8f0"], ["Arkansas, USA", "England", "Bolivia", "Australia"], "Secondary phosphate mineral in fractures and low-grade rocks", "Wood", "Radiating aluminum phosphate for concentric growth, patient organization, and green-white waves moving outward from a hidden center."],
    ["uvarovite", "Uvarovite Garnet", ["Chromium garnet"], "Silicate", "Ca3Cr2(SiO4)3", "Cubic", "6.5-7", "Vitreous", "White", "None", "Small brilliant dodecahedra and drusy crusts", ["#00a83e", "#38ef7d", "#064e2a"], ["Russia", "Finland", "Turkey", "South Africa"], "Chromite-bearing serpentinites", "Wood", "Emerald-green chromium garnet for concentrated growth, brilliant smallness, and the truth that abundance can arrive as a field of tiny exact crystals."],
    ["andradite", "Andradite Garnet", ["Black andradite", "Topazolite"], "Silicate", "Ca3Fe2(SiO4)3", "Cubic", "6.5-7", "Adamantine to resinous", "White", "None", "Dodecahedra and trapezohedra", ["#111827", "#b8860b", "#7c2d12"], ["Italy", "Russia", "Mali", "Arizona, USA"], "Skarns and metamorphosed carbonate rocks", "Earth", "Calcium iron garnet for grounded brilliance, skarn complexity, and one species carrying black, gold, and green possibilities."],
    ["spessartine", "Spessartine Garnet", ["Spessartite"], "Silicate", "Mn3Al2(SiO4)3", "Cubic", "6.5-7.5", "Vitreous", "White", "None", "Dodecahedra, trapezohedra, gem crystals", ["#ff6a00", "#facc15", "#9a3412"], ["Namibia", "Nigeria", "Brazil", "California, USA"], "Granitic pegmatites and metamorphic rocks", "Fire", "Orange manganese garnet for creative heat, precise cubic order, and the bright courage to let enthusiasm become craft."],
    ["pyrope", "Pyrope Garnet", ["Bohemian garnet"], "Silicate", "Mg3Al2(SiO4)3", "Cubic", "7-7.5", "Vitreous", "White", "None", "Rounded grains and dodecahedral crystals", ["#8b1025", "#e11d48", "#3f0715"], ["Czech Republic", "South Africa", "Arizona, USA", "Tanzania"], "Mantle rocks, kimberlites, and placer deposits", "Fire", "Magnesium garnet for mantle memory, deep red vitality, and the ember carried upward from Earth interiors."],
    ["titanite", "Titanite", ["Sphene"], "Silicate", "CaTiSiO5", "Monoclinic", "5-5.5", "Adamantine to resinous", "White", "Distinct", "Wedge-shaped crystals and grains", ["#b7d928", "#facc15", "#7c4a12"], ["Pakistan", "Madagascar", "Russia", "New York, USA"], "Igneous and metamorphic rocks, especially skarns and gneisses", "Wood", "Titanium silicate wedges for spectral fire, analytical precision, and the vivid intelligence hidden inside an angular green crystal."],
    ["axinite", "Axinite", ["Axinite group"], "Borosilicate", "Complex Ca-Fe-Mn-Mg-Al borosilicate", "Triclinic", "6.5-7", "Vitreous", "White", "Good", "Thin wedge-shaped crystals and rosettes", ["#8b5a45", "#8b5cf6", "#d6a56f"], ["France", "Pakistan", "Russia", "California, USA"], "Contact metamorphic rocks and alpine veins", "Earth", "Triclinic borosilicate for asymmetrical strength, sharp wedges, and the beauty of a structure that finds order without right angles."],
    ["lawsonite", "Lawsonite", ["Hydrous calcium aluminum silicate"], "Silicate", "CaAl2Si2O7(OH)2.H2O", "Orthorhombic", "7.5-8", "Vitreous", "White", "Perfect", "Prismatic crystals and granular masses", ["#8cc8ff", "#e0f2fe", "#475569"], ["California, USA", "Italy", "Japan", "New Caledonia"], "High-pressure low-temperature blueschist metamorphism", "Water", "Hydrous blueschist mineral for pressure, stored water, and the geological strength required to remain cool while being carried deep."],
    ["glaucophane", "Glaucophane", ["Blue amphibole"], "Silicate", "Na2(Mg3Al2)Si8O22(OH)2", "Monoclinic", "5.5-6", "Vitreous", "Gray-blue", "Perfect amphibole cleavage", "Bladed and fibrous crystals in blueschist", ["#274690", "#5b8def", "#172554"], ["California, USA", "Greece", "Japan", "Italy"], "High-pressure low-temperature subduction-zone metamorphism", "Water", "Blue amphibole for subduction depth, tectonic endurance, and the cool-colored record of rock transformed under enormous pressure."],
    ["actinolite", "Actinolite", ["Green amphibole"], "Silicate", "Ca2(Mg,Fe)5Si8O22(OH)2", "Monoclinic", "5-6", "Vitreous to silky", "White", "Perfect amphibole cleavage", "Bladed, fibrous, and radiating crystals", ["#397d54", "#86c995", "#173f2b"], ["Canada", "Austria", "Pakistan", "Vermont, USA"], "Low- to medium-grade metamorphic rocks", "Wood", "Green amphibole for fibrous strength, metamorphic growth, and the living-looking line where mineral needles gather into coherent form."],
    ["tremolite", "Tremolite", ["White amphibole"], "Silicate", "Ca2Mg5Si8O22(OH)2", "Monoclinic", "5-6", "Vitreous to silky", "White", "Perfect amphibole cleavage", "Bladed crystals, fibrous masses, granular marble", ["#f1f5e9", "#bbf7d0", "#94a3b8"], ["Italy", "Canada", "Tanzania", "New York, USA"], "Metamorphosed magnesium-rich limestone and dolostone", "Metal", "Pale amphibole for metamorphic purity, fibrous architecture, and careful mineral literacy around forms that may present inhalation hazards."],
    ["hornblende", "Hornblende", ["Dark amphibole"], "Silicate", "Complex Ca-Na-Mg-Fe-Al amphibole", "Monoclinic", "5-6", "Vitreous", "Gray to greenish gray", "Perfect amphibole cleavage", "Prismatic dark crystals and granular masses", ["#111827", "#1f4d3a", "#475569"], ["Canada", "Norway", "New York, USA", "Czech Republic"], "Igneous and metamorphic rocks", "Water", "Dark complex amphibole for rock identification, compositional range, and the sturdy black-green framework inside many familiar stones."],
    ["albite", "Albite", ["Sodium feldspar"], "Silicate", "NaAlSi3O8", "Triclinic", "6-6.5", "Vitreous to pearly", "White", "Perfect in two directions", "Tabular crystals, cleavelandite plates, massive grains", ["#ffffff", "#dbeafe", "#f5d0fe"], ["Brazil", "Pakistan", "Canada", "Maine, USA"], "Granitic pegmatites and many igneous and metamorphic rocks", "Metal", "Sodium feldspar for clean structure, repeated twinning, and the pale foundation on which pegmatite color often grows."],
    ["orthoclase", "Orthoclase", ["Potassium feldspar"], "Silicate", "KAlSi3O8", "Monoclinic", "6", "Vitreous", "White", "Perfect in two directions", "Blocky prisms, Carlsbad twins, massive grains", ["#f4a6a6", "#f8d7c4", "#fff7ed"], ["Madagascar", "Myanmar", "Germany", "Colorado, USA"], "Granites, pegmatites, and metamorphic rocks", "Earth", "Potassium feldspar for blocky stability, granite architecture, and the warm structural matrix that holds quartz and mica together."],
    ["microcline", "Microcline", ["Amazonite host mineral"], "Silicate", "KAlSi3O8", "Triclinic", "6-6.5", "Vitreous", "White", "Perfect in two directions", "Blocky crystals with tartan twinning", ["#ecb7a1", "#63d7c5", "#f8fafc"], ["Brazil", "Russia", "Colorado, USA", "Norway"], "Slow-cooled granites and pegmatites", "Earth", "Triclinic potassium feldspar for patient cooling, tartan order, and the subtle internal crossing that distinguishes near-relatives."],
    ["sanidine", "Sanidine", ["High-temperature potassium feldspar"], "Silicate", "KAlSi3O8", "Monoclinic", "6", "Vitreous", "White", "Perfect in two directions", "Glassy tabular crystals and phenocrysts", ["#f8fafc", "#d6d3d1", "#facc15"], ["Germany", "Italy", "California, USA", "Madagascar"], "Rapidly cooled volcanic rocks such as rhyolite and trachyte", "Fire", "High-temperature feldspar for volcanic timing, clear tabular form, and structure frozen before slow cooling could rearrange it."],
    ["sodalite", "Sodalite", ["Royal blue feldspathoid"], "Feldspathoid", "Na8(Al6Si6O24)Cl2", "Cubic", "5.5-6", "Vitreous to greasy", "White", "Poor", "Massive blue grains and rare dodecahedra", ["#1e40af", "#4338ca", "#f8fafc"], ["Brazil", "Canada", "Namibia", "Russia"], "Silica-undersaturated alkaline igneous rocks", "Water", "Royal blue feldspathoid for lucid thought, white-veined pattern, and the geological world where too little silica creates entirely different architecture."],
    ["lazurite", "Lazurite", ["Blue component of lapis lazuli"], "Feldspathoid", "Complex sodium calcium aluminosilicate sulfate", "Cubic", "5-5.5", "Vitreous to dull", "Bright blue", "Poor", "Dodecahedra and massive grains in marble", ["#123cba", "#2457e6", "#0f172a"], ["Afghanistan", "Russia", "Chile", "Myanmar"], "Contact-metamorphosed limestone", "Water", "The blue mineral heart of lapis lazuli for precise identity, sacred pigment history, and depth separated from the rock that carries it."],
    ["cancrinite", "Cancrinite", ["Yellow feldspathoid"], "Feldspathoid", "Na6Ca2Al6Si6O24(CO3)2.2H2O", "Hexagonal", "5-6", "Vitreous to greasy", "White", "Poor", "Prismatic crystals and massive grains", ["#facc15", "#f59e0b", "#f8fafc"], ["Canada", "Russia", "Norway", "Germany"], "Silica-poor alkaline igneous rocks", "Earth", "Carbonate-bearing feldspathoid for honey color, alkaline complexity, and the mineral possibilities that open when ordinary granite rules no longer apply."],
    ["analcime", "Analcime", ["Analcite"], "Zeolite", "NaAlSi2O6.H2O", "Cubic", "5-5.5", "Vitreous", "White", "Poor", "Trapezohedral crystals and cavity linings", ["#f8fafc", "#fbcfe8", "#dbeafe"], ["Italy", "Iceland", "Canada", "New Jersey, USA"], "Vesicles in volcanic rocks and low-grade alteration zones", "Water", "Cubic zeolite for hydrated order, volcanic cavities, and the soft pearl geometry of water held inside a crystalline framework."],
    ["natrolite", "Natrolite", ["Needle zeolite"], "Zeolite", "Na2Al2Si3O10.2H2O", "Orthorhombic", "5-5.5", "Vitreous to silky", "White", "Perfect", "Slender needles, radiating sprays, cavity linings", ["#ffffff", "#f0abfc", "#bae6fd"], ["India", "Iceland", "Canada", "New Jersey, USA"], "Basalt cavities and altered volcanic rocks", "Metal", "Needle zeolite for fine direction, water-bearing architecture, and luminous white sprays rising from dark volcanic chambers."],
    ["heulandite", "Heulandite", ["Tabular zeolite"], "Zeolite", "Hydrated Ca-Na-K aluminosilicate", "Monoclinic", "3.5-4", "Vitreous to pearly", "White", "Perfect", "Tabular coffin-shaped crystals and sheaves", ["#fca5a5", "#ffffff", "#f8d4bd"], ["India", "Iceland", "Scotland", "Oregon, USA"], "Basalt cavities and low-temperature hydrothermal alteration", "Fire", "Peach-white zeolite for receptive structure, layered water, and the gentle glow of crystals assembling in once-empty volcanic space."],
    ["scolecite", "Scolecite", ["Needle zeolite"], "Zeolite", "CaAl2Si3O10.3H2O", "Monoclinic", "5-5.5", "Vitreous to silky", "White", "Perfect", "Slender needles, sprays, radiating groups", ["#ffffff", "#fce7f3", "#dbeafe"], ["India", "Iceland", "Brazil", "Scotland"], "Basalt cavities and low-temperature alteration", "Metal", "Calcium zeolite needles for quiet radiance, precise growth, and a white crystalline breath spreading outward from one root."],
    ["thomsonite", "Thomsonite", ["Thomsonite-Ca"], "Zeolite", "Hydrated Ca-Na aluminosilicate", "Orthorhombic", "5-5.5", "Vitreous to pearly", "White", "Perfect", "Radiating spheres, nodules, prismatic crystals", ["#f8fafc", "#fb7185", "#84cc16"], ["Minnesota, USA", "India", "Iceland", "Scotland"], "Vesicles in basalt and altered volcanic rocks", "Earth", "Radiating zeolite for concentric pattern, Lake Superior color, and the patient filling of volcanic bubbles with ordered life-like bands."],
    ["beryl", "Beryl", ["Beryl group"], "Silicate", "Be3Al2Si6O18", "Hexagonal", "7.5-8", "Vitreous", "White", "Poor basal cleavage", "Hexagonal prisms and massive crystals", ["#9be7d5", "#f8fafc", "#facc15"], ["Brazil", "Pakistan", "Madagascar", "Maine, USA"], "Granitic pegmatites and some metamorphic rocks", "Metal", "The parent beryllium silicate of emerald, aquamarine, morganite, and goshenite: one hexagonal architecture learning many colors."],
    ["corundum", "Corundum", ["Aluminum oxide"], "Oxide", "Al2O3", "Trigonal", "9", "Vitreous to adamantine", "White", "No true cleavage; parting possible", "Barrel-shaped and tabular crystals, massive grains", ["#64748b", "#ef4444", "#2563eb"], ["Sri Lanka", "Myanmar", "Madagascar", "Montana, USA"], "Metamorphic rocks, basaltic deposits, and alluvial gravels", "Fire", "Hard aluminum oxide and parent of ruby and sapphire, teaching how trace chemistry lets one durable structure speak in many colors."],
    ["muscovite", "Muscovite", ["White mica"], "Silicate", "KAl2(AlSi3O10)(OH)2", "Monoclinic", "2-2.5", "Vitreous to pearly", "White", "Perfect basal cleavage", "Elastic sheets, books, pseudohexagonal plates", ["#f8fafc", "#e7d8b5", "#fbcfe8"], ["Brazil", "India", "Russia", "New Hampshire, USA"], "Granites, pegmatites, schists, and gneisses", "Metal", "Pale sheet silicate for reflection, flexibility, and the geological book whose transparent pages peel apart without losing their inner order."],
    ["biotite", "Biotite", ["Black mica", "Biotite group"], "Mica group", "Complex K-Mg-Fe-Al sheet silicate", "Monoclinic", "2.5-3", "Vitreous to pearly", "White to gray", "Perfect basal cleavage", "Elastic dark sheets, books, pseudohexagonal plates", ["#17120f", "#66513c", "#a78b5c"], ["Canada", "Norway", "Brazil", "New Hampshire, USA"], "Granites, pegmatites, schists, and gneisses", "Earth", "Dark mica for layered memory, igneous and metamorphic literacy, and the flexible strength of a mineral book written in iron and magnesium."],
    ["talc", "Talc", ["Soapstone mineral"], "Silicate", "Mg3Si4O10(OH)2", "Triclinic/monoclinic", "1", "Pearly to greasy", "White", "Perfect basal cleavage", "Foliated masses, plates, compact soapstone", ["#e8f1df", "#ffffff", "#9fb89a"], ["France", "Italy", "Vermont, USA", "China"], "Altered magnesium-rich rocks and metamorphic deposits", "Earth", "The Mohs scale anchor of softness, teaching touch, lubrication, metamorphic alteration, and the quiet strength of yielding without losing substance."],
    ["gypsum", "Gypsum", ["Gypsum mineral", "Alabaster host"], "Sulfate", "CaSO4.2H2O", "Monoclinic", "2", "Vitreous to pearly", "White", "Perfect", "Tabular crystals, fibrous satin spar, massive alabaster, desert roses", ["#ffffff", "#f3d7ba", "#cbd5e1"], ["Mexico", "Spain", "Morocco", "Utah, USA"], "Evaporite basins, caves, and sedimentary deposits", "Metal", "Hydrated calcium sulfate for softness, stored water, desert architecture, and the many bodies one mineral species can wear."],
    ["dolomite", "Dolomite", ["Dolostone mineral"], "Carbonate", "CaMg(CO3)2", "Trigonal", "3.5-4", "Vitreous to pearly", "White", "Perfect rhombohedral cleavage", "Curved rhombohedra, saddle crystals, granular masses", ["#f8c9d4", "#fff5e8", "#9f8f88"], ["Italy", "Spain", "Mexico", "Missouri, USA"], "Sedimentary dolostone, hydrothermal veins, and metamorphic marble", "Earth", "Calcium magnesium carbonate for replacement, patient re-patterning, and the mountain-scale architecture born when limestone changes its chemistry."],
    ["siderite", "Siderite", ["Iron carbonate"], "Carbonate", "FeCO3", "Trigonal", "3.5-4.5", "Vitreous to pearly", "White", "Perfect rhombohedral cleavage", "Rhombohedra, curved crystals, nodules, massive ore", ["#9a5f32", "#d6a56f", "#3f2a1f"], ["England", "Germany", "Brazil", "Colorado, USA"], "Hydrothermal veins, sedimentary iron formations, and metamorphic deposits", "Earth", "Iron carbonate for grounded reserve, brown-gold geometry, and the transformation of buried chemistry into an ore body with weight and purpose."],
    ["cuprite", "Cuprite", ["Ruby copper"], "Oxide", "Cu2O", "Cubic", "3.5-4", "Adamantine to submetallic", "Brownish red", "Poor", "Octahedra, cubes, dodecahedra, capillary forms", ["#9f1239", "#ef233c", "#4a0517"], ["Namibia", "Democratic Republic of Congo", "Arizona, USA", "Russia"], "Oxidized copper deposits", "Fire", "Ruby-red copper oxide for concentrated Fire, octahedral precision, and Cinnabar-standard color carried by copper rather than mercury."],
    ["cassiterite", "Cassiterite", ["Tin stone"], "Oxide", "SnO2", "Tetragonal", "6-7", "Adamantine to greasy", "White to brown", "Indistinct", "Short prisms, knee twins, granular placer pebbles", ["#3b2418", "#b87333", "#f0c27b"], ["Bolivia", "China", "Cornwall, England", "Tasmania, Australia"], "Granitic pegmatites, hydrothermal veins, and placer deposits", "Metal", "Tin oxide for density, durable luster, and the geological journey from granitic source to water-worn placer concentration."],
    ["chromite", "Chromite", ["Chromium ore"], "Oxide", "FeCr2O4", "Cubic", "5.5", "Metallic to submetallic", "Dark brown", "None", "Octahedra, granular masses, massive ore", ["#111111", "#3f2f2f", "#7c4a3a"], ["South Africa", "Kazakhstan", "Turkey", "Montana, USA"], "Ultramafic igneous rocks and layered intrusions", "Metal", "Iron chromium oxide for mantle-dark structure, industrial color, and the deep igneous concentration of an element that later makes emeralds green."],
    ["ilmenite", "Ilmenite", ["Titanium iron oxide"], "Oxide", "FeTiO3", "Trigonal", "5-6", "Metallic to submetallic", "Black", "None", "Tabular crystals, massive grains, black sand", ["#171717", "#475569", "#7f1d1d"], ["Norway", "Canada", "Australia", "New York, USA"], "Mafic igneous rocks, anorthosite, and heavy-mineral sands", "Metal", "Iron titanium oxide for magnetic contrast, black-sand concentration, and the sturdy mineral source behind much of the titanium in modern form."],
    ["goethite", "Goethite", ["Brown iron ore"], "Oxide/hydroxide", "FeO(OH)", "Orthorhombic", "5-5.5", "Adamantine to earthy", "Yellow-brown", "Perfect", "Botryoidal masses, stalactites, needles, earthy coatings", ["#7c3f1d", "#d19a3a", "#2f1c12"], ["Germany", "Australia", "Brazil", "Michigan, USA"], "Weathered iron deposits, bog iron, and hydrothermal alteration", "Earth", "Iron oxyhydroxide for weathering, ochre pigment, and the rounded brown surfaces through which water and oxygen rewrite metallic ore."],
    ["pyrolusite", "Pyrolusite", ["Manganese dioxide"], "Oxide", "MnO2", "Tetragonal", "2-6.5 variable", "Metallic to earthy", "Black", "Perfect", "Fibrous sprays, dendrites, massive ore, prismatic crystals", ["#111827", "#4b5563", "#d1d5db"], ["Germany", "South Africa", "India", "Arizona, USA"], "Oxidized manganese deposits and sedimentary ores", "Metal", "Manganese dioxide for branching dendrites, dark catalytic power, and the caution that a tree-like pattern on stone is not always a fossil."],
    ["nepheline", "Nepheline", ["Nephelite"], "Feldspathoid", "(Na,K)AlSiO4", "Hexagonal", "5.5-6", "Vitreous to greasy", "White", "Poor", "Stubby prisms and massive grains", ["#dbeafe", "#f8fafc", "#c4b5fd"], ["Canada", "Norway", "Russia", "Brazil"], "Silica-undersaturated alkaline igneous rocks", "Earth", "Pale feldspathoid for chemical possibility, alkaline magmas, and the alternate mineral architecture that appears when silica is scarce."],
    ["leucite", "Leucite", ["White garnet-like feldspathoid"], "Feldspathoid", "KAlSi2O6", "Tetragonal", "5.5-6", "Vitreous", "White", "Poor", "Pseudo-cubic trapezohedra and volcanic grains", ["#f8fafc", "#e7e5e4", "#f4d58d"], ["Italy", "Germany", "Uganda", "Wyoming, USA"], "Potassium-rich silica-poor volcanic rocks", "Fire", "High-temperature potassium feldspathoid for volcanic immediacy, pale pseudo-cubic form, and crystal order born directly from unusual lava."],
    ["aegirine", "Aegirine", ["Acmite"], "Silicate", "NaFe3+Si2O6", "Monoclinic", "6", "Vitreous", "Yellow-gray", "Good", "Long prismatic blades and radiating sprays", ["#102f2b", "#2f6f5e", "#111827"], ["Malawi", "Norway", "Russia", "Arkansas, USA"], "Alkaline igneous rocks and pegmatites", "Water", "Dark green sodium iron pyroxene for directed depth, alkaline complexity, and spear-like growth carrying Water through nearly black stone."],
    ["augite", "Augite", ["Dark pyroxene"], "Silicate", "Complex Ca-Mg-Fe-Al pyroxene", "Monoclinic", "5.5-6", "Vitreous", "Gray-green", "Good in two directions", "Short blocky prisms and granular masses", ["#15251c", "#495b45", "#111827"], ["Italy", "Germany", "Canada", "Oregon, USA"], "Basalt, gabbro, and many mafic igneous rocks", "Earth", "Common dark pyroxene for basalt literacy, blocky strength, and the foundational mineral presence that makes ordinary volcanic rock intelligible."],
    ["enstatite", "Enstatite", ["Magnesium orthopyroxene"], "Silicate", "Mg2Si2O6", "Orthorhombic", "5-6", "Vitreous to pearly", "Gray-white", "Good in two directions", "Prismatic crystals, fibrous masses, mantle grains", ["#7f8f6b", "#d6d3b6", "#3f4a36"], ["Tanzania", "Myanmar", "Norway", "Arizona, USA"], "Peridotites, meteorites, and magnesium-rich metamorphic rocks", "Earth", "Magnesium pyroxene for mantle steadiness, meteorite kinship, and the subdued green-brown strength of deep planetary material."],
    ["wollastonite", "Wollastonite", ["Calcium silicate"], "Silicate", "CaSiO3", "Triclinic", "4.5-5", "Vitreous to pearly", "White", "Perfect", "Bladed, acicular, fibrous, and massive aggregates", ["#ffffff", "#cbd5e1", "#f5d0fe"], ["China", "India", "Mexico", "New York, USA"], "Contact-metamorphosed limestone and skarns", "Metal", "White calcium silicate for contact metamorphism, needle-like direction, and the clean mineral line drawn where magma heat meets carbonate rock."],
    ["zoisite", "Zoisite", ["Parent mineral of tanzanite"], "Silicate", "Ca2Al3(SiO4)3(OH)", "Orthorhombic", "6-7", "Vitreous", "White", "Perfect", "Prismatic crystals and massive granular material", ["#5f8f60", "#e11d48", "#7c3aed"], ["Tanzania", "Austria", "Norway", "Pakistan"], "Metamorphic rocks and hydrothermal alteration zones", "Wood", "The many-colored parent of tanzanite and thulite, teaching how one orthorhombic structure can carry green, pink, and blue-violet lives."],
    ["clinozoisite", "Clinozoisite", ["Monoclinic epidote-group mineral"], "Silicate", "Ca2Al3(Si2O7)(SiO4)O(OH)", "Monoclinic", "6-7", "Vitreous", "White", "Perfect", "Prismatic crystals and granular metamorphic masses", ["#b7c98c", "#f8fafc", "#7c8f58"], ["Austria", "Pakistan", "Italy", "California, USA"], "Regional metamorphic rocks and altered igneous rocks", "Wood", "Pale epidote-group silicate for subtle growth, metamorphic transformation, and the importance of small chemical differences inside a mineral family."],
    ["chlorite", "Chlorite", ["Chlorite group"], "Silicate", "Complex Mg-Fe-Al sheet silicate", "Monoclinic", "2-2.5", "Pearly to dull", "Pale green", "Perfect basal cleavage", "Flexible green sheets, rosettes, fine-grained masses", ["#3f6b46", "#8fb996", "#183c25"], ["Switzerland", "Italy", "Canada", "Vermont, USA"], "Low-grade metamorphic rocks and hydrothermal alteration", "Wood", "Green sheet silicate for low-grade metamorphism, alteration halos, and the soft leafy texture through which rock records changing pressure and fluid."],
    ["kaolinite", "Kaolinite", ["China clay"], "Clay mineral", "Al2Si2O5(OH)4", "Triclinic", "2-2.5", "Pearly to earthy", "White", "Perfect basal cleavage", "Microscopic plates, earthy masses, clay beds", ["#fffdf4", "#e7ded0", "#c9b9a5"], ["China", "Brazil", "Georgia, USA", "England"], "Deep weathering of feldspar-rich rocks and hydrothermal alteration", "Earth", "White clay mineral for weathering, porcelain, touch, and the immense material consequence of crystals too small for the unaided eye."],
    ["montmorillonite", "Montmorillonite", ["Smectite clay"], "Clay mineral", "Hydrated Na-Ca-Al-Mg sheet silicate", "Monoclinic", "1-2", "Dull to earthy", "White", "Perfect basal cleavage", "Microscopic swelling plates and clay masses", ["#e8dcc9", "#f8fafc", "#9ca3af"], ["France", "Wyoming, USA", "Japan", "Italy"], "Altered volcanic ash, bentonite beds, and soils", "Water", "Swelling clay for absorption, expansion, soil-water relationship, and the astonishing force generated when microscopic layers welcome water between them."],
    ["illite", "Illite", ["Clay mica"], "Clay mineral", "Hydrated K-Al-Mg-Fe sheet silicate", "Monoclinic", "1-2", "Pearly to earthy", "White", "Perfect basal cleavage", "Microscopic flaky clay aggregates", ["#d8c7a8", "#f5f0e6", "#8b7a63"], ["Illinois, USA", "France", "Canada", "China"], "Sedimentary mudrocks, soils, and low-grade alteration", "Earth", "Fine potassium clay for shale, soil, sedimentary memory, and the quiet mineral majority that shapes landscapes without forming showy crystals."],
    ["bauxite", "Bauxite", ["Aluminum ore rock"], "Rock/ore", "Mixture of hydrous aluminum oxides with iron oxides and clays", "Microcrystalline mixture", "1-3", "Dull to earthy", "White to red-brown", "None", "Pisolitic, nodular, earthy, massive ore", ["#a63d2f", "#d97745", "#f2c17d"], ["Australia", "Guinea", "Jamaica", "Brazil"], "Intense tropical weathering and lateritic profiles", "Earth", "Red-brown aluminum ore for climate, deep weathering, resource geology, and the way rain can patiently refine an entire landscape into concentrated matter."],
    ["hemimorphite", "Hemimorphite", ["Calamine silicate"], "Silicate", "Zn4Si2O7(OH)2.H2O", "Orthorhombic", "4.5-5", "Vitreous to adamantine", "White", "Perfect", "Hemimorphic crystals, fans, botryoidal crusts", ["#6ee7e7", "#ffffff", "#1e88a8"], ["Mexico", "China", "Namibia", "Arizona, USA"], "Oxidized zinc deposits", "Water", "Blue-white zinc silicate for polarity, unequal crystal ends, and the mineral proof that one body can grow with two distinct faces."],
    ["zincite", "Zincite", ["Red zinc oxide"], "Oxide", "ZnO", "Hexagonal", "4", "Subadamantine to resinous", "Orange-yellow", "Perfect", "Hexagonal pyramids, plates, granular masses", ["#ff3b30", "#ff8c1a", "#7f1d1d"], ["New Jersey, USA", "Poland", "Spain", "Namibia"], "Metamorphosed zinc deposits and rare volcanic occurrences", "Fire", "Red-orange zinc oxide for electric color, historic ore geology, and a fierce little hexagonal flame held in mineral form."],
    ["cerussite", "Cerussite", ["Lead carbonate"], "Carbonate", "PbCO3", "Orthorhombic", "3-3.5", "Adamantine", "White", "Good", "Prismatic crystals, reticulated twins, snowflake-like groups", ["#ffffff", "#cbd5e1", "#7dd3fc"], ["Namibia", "Morocco", "Australia", "Arizona, USA"], "Oxidized lead deposits", "Metal", "Lead carbonate for brilliant luster, intricate twinning, and the disciplined separation of visual purity from chemical safety."],
    ["uraninite", "Uraninite", ["Pitchblende", "Uranium oxide"], "Oxide", "UO2 with variable oxidation products", "Cubic", "5-6", "Submetallic to greasy", "Brown-black", "Poor", "Cubes, octahedra, botryoidal and massive pitchblende", ["#111111", "#38451f", "#7c6f23"], ["Canada", "Czech Republic", "Democratic Republic of Congo", "Colorado, USA"], "Granitic pegmatites and hydrothermal uranium veins", "Fire", "Dense uranium oxide for atomic Earth power, radiation literacy, deep time, and the absolute necessity of containment, distance, and informed respect."],
    ["monazite", "Monazite-(Ce)", ["Monazite"], "Phosphate", "(Ce,La,Nd,Th)PO4", "Monoclinic", "5-5.5", "Resinous to adamantine", "White", "Distinct", "Tabular crystals and heavy rounded placer grains", ["#b7791f", "#f6c453", "#6b3f16"], ["Brazil", "Madagascar", "India", "North Carolina, USA"], "Granitic rocks, pegmatites, metamorphic rocks, and heavy-mineral sands", "Fire", "Rare-earth phosphate for geologic age, heavy-mineral concentration, and the quiet radioactive clock carried inside a honey-brown grain."],
    ["wolframite", "Wolframite", ["Tungsten ore"], "Tungstate", "(Fe,Mn)WO4", "Monoclinic", "4-4.5", "Submetallic to resinous", "Dark brown", "Perfect", "Bladed crystals, tabular prisms, massive ore", ["#1f1b18", "#5b4636", "#8b6f47"], ["China", "Portugal", "Bolivia", "Colorado, USA"], "Granitic veins, greisens, and pegmatites", "Metal", "Iron manganese tungstate for weight, bladed resolve, strategic metal, and the dense practical value hidden inside dark modest form."],
    ["spodumene", "Spodumene", ["Lithium pyroxene", "Parent of kunzite and hiddenite"], "Silicate", "LiAlSi2O6", "Monoclinic", "6.5-7", "Vitreous", "White", "Perfect", "Long flattened prisms, giant pegmatite crystals", ["#d8f3dc", "#fbcfe8", "#c4b5fd"], ["Brazil", "Afghanistan", "Pakistan", "South Dakota, USA"], "Lithium-rich granitic pegmatites", "Water", "Lithium pyroxene for giant crystal growth, hidden pink and green possibilities, and the concentrated chemistry of the latest pegmatite fluids."],
    ["petalite", "Petalite", ["Castorite", "Lithium feldspathoid-like silicate"], "Silicate", "LiAlSi4O10", "Monoclinic", "6-6.5", "Vitreous to pearly", "White", "Perfect", "Tabular crystals and cleavable massive material", ["#ffffff", "#f5d0fe", "#bae6fd"], ["Sweden", "Brazil", "Namibia", "Zimbabwe"], "Lithium-rich granitic pegmatites", "Water", "Pale lithium silicate for lightness, clean cleavage, battery-age geology, and the serene surface of a mineral carrying concentrated elemental potential."],
    ["pollucite", "Pollucite", ["Cesium zeolite"], "Zeolite", "(Cs,Na)2Al2Si4O12.2H2O", "Cubic", "6.5", "Vitreous to greasy", "White", "None", "Massive grains and rare trapezohedral crystals", ["#f8fafc", "#dbeafe", "#cbd5e1"], ["Canada", "Zimbabwe", "Namibia", "Afghanistan"], "Highly evolved lithium-cesium-tantalum pegmatites", "Water", "Cesium-bearing zeolite for hidden density, rare-element concentration, and a nearly colorless body holding one of the periodic table's heaviest alkali voices."],
    ["euclase", "Euclase", ["Beryllium aluminum silicate"], "Silicate", "BeAlSiO4(OH)", "Monoclinic", "7.5", "Vitreous", "White", "Perfect", "Sharp prismatic crystals and transparent gem rough", ["#b9f3ff", "#ffffff", "#4f9fcf"], ["Brazil", "Colombia", "Zimbabwe", "Russia"], "Pegmatites and hydrothermal veins", "Metal", "Sharp blue-white beryllium silicate for lucidity, precision, and the paradox of considerable hardness joined to perfectly vulnerable cleavage."],
    ["jeremejevite", "Jeremejevite", ["Rare borate gem"], "Borate", "Al6B5O15(F,OH)3", "Hexagonal", "6.5-7.5", "Vitreous", "White", "None", "Slender hexagonal prisms and transparent gem crystals", ["#bde8ff", "#fff4c2", "#c4b5fd"], ["Namibia", "Myanmar", "Tajikistan", "Germany"], "Granitic pegmatites", "Metal", "Rare aluminum borate for poised clarity, slender hexagonal growth, and the quiet astonishment of a gem species most people never meet."],
    ["grandidierite", "Grandidierite", ["Blue-green borosilicate"], "Borosilicate", "(Mg,Fe)Al3(BO3)(SiO4)O2", "Orthorhombic", "7-7.5", "Vitreous", "White", "Perfect", "Prismatic grains and rare transparent gem crystals", ["#0f8b8d", "#62d5c8", "#164e63"], ["Madagascar", "Sri Lanka", "Namibia", "New Zealand"], "Aluminum-rich metamorphic rocks and pegmatitic environments", "Water", "Blue-green borosilicate for oceanic depth, rare transparency, and the patient gemological work required to distinguish beauty from identity."],
    ["taaffeite", "Taaffeite", ["Taaffeite group gem"], "Oxide", "BeMgAl4O8", "Hexagonal", "8-8.5", "Vitreous", "White", "None", "Small tabular and prismatic gem crystals", ["#d8b4fe", "#fbcfe8", "#ffffff"], ["Sri Lanka", "Tanzania", "Myanmar", "China"], "Metamorphic carbonate rocks and gem gravels", "Fire", "Lavender beryllium magnesium oxide for gemological discernment, rarity discovered through careful testing, and brilliance that almost hid under another mineral's name."],
    ["musgravite", "Musgravite", ["Magnesiotaaffeite-6N3S"], "Oxide", "Complex Be-Mg-Al oxide", "Hexagonal", "8-8.5", "Vitreous", "White", "None", "Rare transparent grains and small prismatic crystals", ["#8f74a8", "#c4b5fd", "#f8fafc"], ["Australia", "Sri Lanka", "Tanzania", "Madagascar"], "High-grade metamorphic rocks and gem gravels", "Fire", "Smoky violet taaffeite-group rarity for disciplined wonder, advanced identification, and the humility of meeting a stone rarer than its fame."],
    ["poudretteite", "Poudretteite", ["Rare pink cyclosilicate"], "Silicate", "KNa2B3Si12O30", "Hexagonal", "5", "Vitreous", "White", "None", "Tiny prismatic crystals and rare transparent gems", ["#ff9acb", "#ffd7ea", "#9f4f8f"], ["Myanmar", "Quebec, Canada"], "Marble-associated pegmatitic environments", "Fire", "Pink boron silicate for delicate rarity, precise naming, and the HeartStone lesson that a tiny crystal can carry an enormous field of attention."],
    ["red-beryl", "Red Beryl", ["Bixbite", "Red emerald"], "Silicate", "Be3Al2Si6O18 colored by manganese", "Hexagonal", "7.5-8", "Vitreous", "White", "Poor basal cleavage", "Small hexagonal prisms in rhyolite cavities", ["#b70f3b", "#ff3158", "#4a0517"], ["Utah, USA", "New Mexico, USA"], "Gas cavities and fractures in topaz-bearing rhyolite", "Fire", "Scarlet beryl for rare volcanic precision, manganese color, and an intense red crystal life born far from emerald's usual geology."],
    ["amblygonite", "Amblygonite", ["Lithium aluminum phosphate"], "Phosphate", "LiAlPO4(F,OH)", "Triclinic", "5.5-6", "Vitreous to greasy", "White", "Perfect", "Blocky crystals and cleavable massive grains", ["#fff4c2", "#d9f99d", "#e9d5ff"], ["Brazil", "Germany", "Namibia", "South Dakota, USA"], "Lithium-rich granitic pegmatites", "Water", "Lithium phosphate for soft yellow-green calm, pegmatite chemistry, and the inward reserve of a mineral whose name means blunt angles."],
    ["sinhalite", "Sinhalite", ["Magnesium aluminum borate"], "Borate", "MgAlBO4", "Orthorhombic", "6.5-7", "Vitreous", "White", "None", "Rounded grains and rare prismatic crystals", ["#b68b46", "#f2c879", "#5e4527"], ["Sri Lanka", "Myanmar", "Tanzania", "Madagascar"], "High-grade metamorphic rocks and gem gravels", "Earth", "Honey-brown borate for measured warmth, alluvial discovery, and the gemological clarity required to separate subtle Earth colors from one another."],
    ["ajoite", "Ajoite", ["Blue-green copper silicate"], "Silicate", "Complex hydrated K-Na-Cu-Al silicate", "Triclinic", "3.5", "Vitreous", "Pale green", "Perfect", "Tiny bladed crystals, sprays, and inclusions in quartz", ["#00a6a6", "#58e0d4", "#0b4f6c"], ["Arizona, USA", "South Africa", "Zimbabwe"], "Oxidized copper deposits and quartz veins", "Water", "Arizona-born blue-green copper silicate for inclusion worlds, lucid depth, and the little mineral garden that can transform clear quartz into an inner landscape."],
    ["gilalite", "Gilalite", ["Medusa quartz inclusion mineral"], "Silicate", "Cu5Si6O17.7H2O", "Hexagonal", "2", "Vitreous to dull", "Pale green", "Perfect", "Microscopic blue-green plates, crusts, inclusions", ["#22c1c3", "#7ef9e6", "#176b87"], ["Arizona, USA", "Brazil", "Italy"], "Oxidized copper deposits and rare quartz inclusions", "Water", "Hydrated copper silicate for microscopic worlds, floating color, and the reminder that a mineral may become visually immense only after entering another crystal."],
    ["papagoite", "Papagoite", ["Arizona copper silicate"], "Silicate", "CaCuAlSi2O6(OH)3", "Orthorhombic", "5-5.5", "Vitreous", "Pale blue", "Good", "Small blue crystals, crusts, and quartz inclusions", ["#1677c8", "#49b9f2", "#0b315f"], ["Arizona, USA", "Namibia", "South Africa"], "Oxidized copper zones", "Water", "Vivid blue Arizona copper silicate for locality memory, rare inclusion color, and a desert-sky current held inside stone."],
    ["plancheite", "Plancheite", ["Fibrous copper silicate"], "Silicate", "Cu8Si8O22(OH)4.H2O", "Orthorhombic", "5.5-6", "Silky to vitreous", "Pale blue", "Perfect", "Fibrous sprays, crusts, acicular crystals", ["#008ecf", "#6dd5fa", "#083b66"], ["Democratic Republic of Congo", "Namibia", "Arizona, USA", "Chile"], "Oxidized copper deposits", "Water", "Electric blue fibrous copper silicate for directed flow, silky radiance, and the capillary geometry of mineral Water moving through ore."],
    ["kinoite", "Kinoite", ["Calcium copper silicate"], "Silicate", "Ca2Cu2Si3O8(OH)4", "Monoclinic", "5", "Vitreous", "Pale blue", "Perfect", "Prismatic blue crystals and massive seams", ["#006bb6", "#1fc8db", "#062f4f"], ["Arizona, USA", "Mexico", "Japan"], "Oxidized copper deposits and skarn-related zones", "Water", "Deep blue calcium copper silicate for Arizona geology, crystalline flow, and the meeting of copper color with calcium-bearing rock."],
    ["atacamite", "Atacamite", ["Copper chloride hydroxide"], "Halide", "Cu2Cl(OH)3", "Orthorhombic", "3-3.5", "Adamantine to vitreous", "Apple green", "Perfect", "Prismatic crystals, fibrous masses, crusts", ["#00b84f", "#8cff66", "#075e36"], ["Chile", "Australia", "Mexico", "Arizona, USA"], "Arid oxidized copper deposits and copper-bearing coastal environments", "Wood", "Emerald-green copper chloride for desert oxidation, salt-bearing chemistry, and the vivid life-color that appears where dryness preserves unusual reactions."],
    ["brochantite", "Brochantite", ["Copper sulfate hydroxide"], "Sulfate", "Cu4SO4(OH)6", "Monoclinic", "3.5-4", "Vitreous", "Pale green", "Perfect", "Prismatic crystals, acicular sprays, crusts", ["#0aa344", "#55e66f", "#064e2a"], ["Chile", "Namibia", "Arizona, USA", "Greece"], "Arid oxidized copper deposits", "Wood", "Bright green copper sulfate for secondary growth, arid-zone chemistry, and the mineral greening that arrives after primary ore meets air and water."],
    ["libethenite", "Libethenite", ["Copper phosphate hydroxide"], "Phosphate", "Cu2PO4OH", "Orthorhombic", "4", "Vitreous", "Light green", "Poor", "Short prismatic crystals, clusters, crusts", ["#1f7a3f", "#7ccf63", "#183d28"], ["Slovakia", "Portugal", "Democratic Republic of Congo", "Arizona, USA"], "Oxidized copper-phosphate deposits", "Wood", "Deep green copper phosphate for compact growth, historic locality, and the phosphorus-bearing bridge between mineral ore and the chemistry of living systems."],
    ["aurichalcite", "Aurichalcite", ["Zinc copper carbonate hydroxide"], "Carbonate", "(Zn,Cu)5(CO3)2(OH)6", "Monoclinic", "1-2", "Pearly to silky", "White to pale green", "Perfect", "Delicate acicular sprays, tufts, and crusts", ["#42e8e0", "#9ff6df", "#167f8c"], ["Bisbee, Arizona, USA", "Kelly, New Mexico, USA", "Laurion, Greece", "Mexico"], "Bisbee, Arizona reference focus", "Metal", "A pale blue-green breath over oxidized zinc and copper ore, teaching that secondary minerals can be both fragile and intensely articulate."],
    ["rosasite", "Rosasite", ["Copper zinc carbonate hydroxide"], "Carbonate", "(Cu,Zn)2(CO3)(OH)2", "Monoclinic", "4", "Silky to vitreous", "Pale green", "Perfect", "Botryoidal crusts, radial fibers, and rounded aggregates", ["#00a884", "#64efc4", "#075f57"], ["Bisbee, Arizona, USA", "Ojuela Mine, Mexico", "Sardinia, Italy", "Tsumeb, Namibia"], "Rosas Mine, Sardinia, Italy", "Wood", "Green-blue copper-zinc spheres for the patient chemistry of oxidation zones, where two metals share one rounded growing skin."],
    ["antlerite", "Antlerite", ["Copper sulfate hydroxide"], "Sulfate", "Cu3SO4(OH)4", "Orthorhombic", "3.5", "Vitreous", "Pale green", "Perfect", "Tabular to prismatic crystals and fibrous aggregates", ["#00b74f", "#6aff78", "#064f2c"], ["Antler Mine, Arizona, USA", "Chuquicamata, Chile", "Broken Hill, Australia", "Namibia"], "Antler Mine, Arizona, USA", "Wood", "A vivid green Arizona sulfate born where copper ore, oxygen, and acidic water negotiate a new mineral form."],
    ["spangolite", "Spangolite", ["Hydrated copper aluminum sulfate chloride"], "Sulfate", "Cu6Al(SO4)(OH)12Cl·3H2O", "Trigonal", "2", "Vitreous", "Pale green", "Perfect basal", "Hexagonal plates, rosettes, and crusts", ["#00a96b", "#5df0b4", "#103e45"], ["Tombstone, Arizona, USA", "Cornwall, England", "Laurion, Greece", "Chile"], "Tombstone, Arizona, USA", "Wood", "Emerald plates from a complex oxidized-zone recipe, carrying copper, aluminum, sulfate, chloride, and water in one meticulous desert architecture."],
    ["linarite", "Linarite", ["Lead copper sulfate hydroxide"], "Sulfate", "PbCuSO4(OH)2", "Monoclinic", "2.5", "Adamantine to vitreous", "Pale blue", "Perfect", "Elongated prismatic crystals, sprays, and crusts", ["#0958ff", "#4faeff", "#102a75"], ["Arizona, USA", "California, USA", "Leadhills, Scotland", "Tsumeb, Namibia"], "Linares, Spain", "Water", "An electric blue lead-copper sulfate whose beauty and toxicity insist that wonder and responsible handling belong in the same lesson."],
    ["caledonite", "Caledonite", ["Lead copper carbonate sulfate hydroxide"], "Carbonate-Sulfate", "Pb5Cu2(CO3)(SO4)3(OH)6", "Orthorhombic", "2.5-3", "Vitreous to resinous", "Pale blue", "Good", "Prismatic crystals and crystalline crusts", ["#087de8", "#5be8d7", "#18345d"], ["Arizona, USA", "Leadhills, Scotland", "Tsumeb, Namibia", "Chile"], "Leadhills, Scotland", "Water", "Blue-green mixed-anion crystals that join carbonate and sulfate chemistry around lead and copper, a compact study in complexity at an oxidation front."],
    ["clinoclase", "Clinoclase", ["Copper arsenate hydroxide"], "Arsenate", "Cu3AsO4(OH)3", "Monoclinic", "2.5-3", "Vitreous", "Greenish blue", "Perfect", "Tabular crystals, rosettes, and drusy crusts", ["#007d91", "#20d6c7", "#102e56"], ["Majuba Hill, Nevada, USA", "Arizona, USA", "Cornwall, England", "Tsumeb, Namibia"], "Wheal Gorland, Cornwall, England", "Water", "Deep blue-green copper arsenate for reading crystal form carefully and handling arsenic-bearing beauty with informed restraint."],
    ["olivenite", "Olivenite", ["Copper arsenate hydroxide"], "Arsenate", "Cu2AsO4OH", "Orthorhombic", "3", "Adamantine to vitreous", "Olive green", "Indistinct", "Prismatic needles, fibrous masses, and crusts", ["#738b19", "#b2d33d", "#283e16"], ["Arizona, USA", "Utah, USA", "Cornwall, England", "Tsumeb, Namibia"], "Cornwall, England reference focus", "Wood", "Olive needles grown from arsenic-bearing copper ore, making color, chemistry, and caution inseparable parts of close observation."],
    ["cornwallite", "Cornwallite", ["Copper arsenate hydroxide"], "Arsenate", "Cu5(AsO4)2(OH)4", "Monoclinic", "4.5", "Vitreous", "Pale green", "Indistinct", "Botryoidal coatings, fibrous crusts, and rare crystals", ["#168f4b", "#76dc68", "#214b28"], ["Arizona, USA", "Utah, USA", "Cornwall, England", "Germany"], "Cornwall, England", "Wood", "Rounded green copper arsenate surfaces that reveal how oxidation can soften visual form while increasing chemical complexity."],
    ["duftite", "Duftite", ["Lead copper arsenate hydroxide"], "Arsenate", "PbCu(AsO4)(OH)", "Orthorhombic", "4.5", "Resinous to vitreous", "Pale green", "Distinct", "Crusts, rounded aggregates, and small prismatic crystals", ["#64a625", "#b4e24d", "#384914"], ["Arizona, USA", "Tsumeb, Namibia", "Morocco", "Germany"], "Tsumeb, Namibia", "Wood", "Apple-green lead-copper arsenate balancing visual liveliness with the sober mineral literacy required by lead and arsenic."],
    ["bayldonite", "Bayldonite", ["Lead copper arsenate hydroxide"], "Arsenate", "PbCu3(AsO4)2(OH)2", "Monoclinic", "4.5", "Resinous", "Apple green", "None", "Botryoidal crusts and compact granular masses", ["#69b526", "#c5ef4a", "#3f5615"], ["Arizona, USA", "Utah, USA", "Cornwall, England", "Namibia"], "Cornwall, England reference focus", "Wood", "A dense apple-green oxidation-zone mineral showing how copper color can conceal a much heavier lead-arsenate chemistry."],
    ["mottramite", "Mottramite", ["Lead copper vanadate hydroxide"], "Vanadate", "PbCu(VO4)(OH)", "Orthorhombic", "3", "Greasy to resinous", "Brownish green", "None", "Botryoidal crusts, granular masses, and rare crystals", ["#68751c", "#b5a62c", "#3d2814"], ["Arizona, USA", "New Mexico, USA", "Tsumeb, Namibia", "Zambia"], "Mottram St Andrew, England", "Earth", "Olive-brown lead-copper vanadate for studying the quieter colors of oxidized ore and the density hidden beneath an earthy surface."],
    ["descloizite", "Descloizite", ["Lead zinc vanadate hydroxide"], "Vanadate", "PbZn(VO4)(OH)", "Orthorhombic", "3-3.5", "Greasy to vitreous", "Brown to orange", "None", "Pyramidal crystals, crusts, and stalactitic masses", ["#c46a13", "#f1b72b", "#5a3217"], ["Arizona, USA", "New Mexico, USA", "Tsumeb, Namibia", "Zambia"], "Córdoba, Argentina reference focus", "Earth", "Orange-brown lead-zinc vanadate for seeing desert ore not as dull residue but as a chemically active second landscape."],
    ["chenevixite", "Chenevixite", ["Copper iron arsenate hydroxide"], "Arsenate", "Cu2Fe3+2(AsO4)2(OH)4·H2O", "Monoclinic", "3.5-4", "Dull to earthy", "Yellow green", "None", "Earthy coatings, botryoidal crusts, and compact masses", ["#8a9c22", "#d0ba3b", "#3f4319"], ["Arizona, USA", "Cornwall, England", "Chile", "Namibia"], "Cornwall, England reference focus", "Earth", "Earthy yellow-green copper-iron arsenate for honoring minerals that teach through crust, alteration, and chemistry rather than gem transparency."],
    ["pharmacosiderite", "Pharmacosiderite", ["Hydrated potassium iron arsenate"], "Arsenate", "KFe3+4(AsO4)3(OH)4·6-7H2O", "Cubic", "2.5", "Adamantine to vitreous", "Yellow green", "Indistinct", "Tiny cubes, coatings, and drusy aggregates", ["#a4bb24", "#e2e84a", "#4e5c1d"], ["Arizona, USA", "Utah, USA", "Cornwall, England", "Germany"], "Cornwall, England reference focus", "Metal", "Tiny yellow-green cubes joining arsenate chemistry to geometric precision, with a name that remembers the historical entanglement of mineral and medicine."],
    ["scorodite", "Scorodite", ["Hydrated iron arsenate"], "Arsenate", "FeAsO4·2H2O", "Orthorhombic", "3.5-4", "Vitreous", "Pale green", "Poor", "Pyramidal crystals, crusts, and earthy masses", ["#6d9a7f", "#b8d7b0", "#384d50"], ["Arizona, USA", "Nevada, USA", "Saxony, Germany", "Brazil"], "Saxony, Germany reference focus", "Metal", "Muted green iron arsenate for understanding how arsenic can be immobilized in secondary minerals while remaining a serious handling concern."],
    ["annabergite", "Annabergite", ["Nickel bloom"], "Arsenate", "Ni3(AsO4)2·8H2O", "Monoclinic", "1.5-2.5", "Vitreous", "Pale green", "Perfect", "Acicular crystals, fibrous crusts, and green coatings", ["#6ee56b", "#c2ff9d", "#276b38"], ["Arizona, USA", "Nevada, USA", "Saxony, Germany", "Morocco"], "Annaberg, Saxony, Germany", "Wood", "Nickel bloom in fresh green, historically signaling hidden nickel ore while demanding respect for arsenate chemistry and fragile hydration."],
    ["erythrite", "Erythrite", ["Cobalt bloom"], "Arsenate", "Co3(AsO4)2·8H2O", "Monoclinic", "1.5-2.5", "Vitreous", "Pale red", "Perfect", "Needles, radial sprays, and vivid crusts", ["#e82c7d", "#ff89c7", "#7b194d"], ["Arizona, USA", "Ontario, Canada", "Morocco", "Saxony, Germany"], "Saxony, Germany reference focus", "Fire", "Cobalt bloom in radiant magenta, a field sign whose extraordinary color carries both geological information and arsenate caution."],
    ["proustite", "Proustite", ["Light ruby silver"], "Sulfosalt", "Ag3AsS3", "Trigonal", "2-2.5", "Adamantine", "Vermilion", "Distinct", "Prismatic and scalenohedral crystals, massive grains", ["#ed193d", "#ff5b59", "#6b1027"], ["Arizona, USA", "Nevada, USA", "Saxony, Germany", "Chile"], "Saxony, Germany reference focus", "Fire", "Translucent ruby silver for the meeting of precious metal, arsenic, sulfur, and red light in hydrothermal vein history."],
    ["pyrargyrite", "Pyrargyrite", ["Dark ruby silver"], "Sulfosalt", "Ag3SbS3", "Trigonal", "2.5", "Adamantine", "Purplish red", "Distinct", "Prismatic crystals, grains, and compact masses", ["#8a0f3d", "#d52c64", "#3a0b23"], ["Arizona, USA", "Nevada, USA", "Mexico", "Saxony, Germany"], "Saxony, Germany reference focus", "Fire", "Dark ruby silver carrying antimony instead of arsenic, teaching comparison within a visually related but chemically distinct mineral pair."],
    ["acanthite", "Acanthite", ["Silver sulfide"], "Sulfide", "Ag2S", "Monoclinic", "2-2.5", "Metallic", "Black", "Indistinct", "Distorted crystals, wires, grains, and massive aggregates", ["#171926", "#68697b", "#b9b7c4"], ["Arizona, USA", "Nevada, USA", "Mexico", "Saxony, Germany"], "Jáchymov, Czech Republic reference focus", "Metal", "Soft black silver sulfide stable at ordinary temperatures, preserving the low-temperature shape of silver after higher-temperature argentite transforms."],
    ["stephanite", "Stephanite", ["Brittle silver ore"], "Sulfosalt", "Ag5SbS4", "Orthorhombic", "2-2.5", "Metallic", "Black", "Imperfect", "Prismatic crystals, rosettes, and massive grains", ["#20212d", "#656778", "#9d91ad"], ["Arizona, USA", "Nevada, USA", "Mexico", "Saxony, Germany"], "Saxony, Germany reference focus", "Metal", "A brittle silver-antimony sulfosalt revealing that high precious-metal content does not guarantee durability, simplicity, or visual brightness."],
    ["tetrahedrite", "Tetrahedrite", ["Gray copper ore"], "Sulfosalt", "(Cu,Fe)12Sb4S13", "Cubic", "3.5-4", "Metallic", "Black", "None", "Tetrahedral crystals and massive granular ore", ["#272a31", "#77746b", "#bb8d4a"], ["Bisbee, Arizona, USA", "Butte, Montana, USA", "Peru", "Romania"], "Central European mining districts reference focus", "Metal", "Tetrahedral gray copper ore for studying substitution, silver-bearing varieties, and the geometric intelligence hidden in dark metallic masses."],
    ["tennantite", "Tennantite", ["Arsenic gray copper ore"], "Sulfosalt", "(Cu,Fe)12As4S13", "Cubic", "3-4.5", "Metallic", "Black", "None", "Tetrahedral crystals and massive granular ore", ["#222832", "#596b68", "#9a8054"], ["Bisbee, Arizona, USA", "Butte, Montana, USA", "Peru", "Namibia"], "Cornwall, England reference focus", "Metal", "The arsenic-bearing partner of tetrahedrite, important in copper geology and in the practical responsibility of understanding ore composition."],
    ["enargite", "Enargite", ["Copper arsenic sulfide"], "Sulfide", "Cu3AsS4", "Orthorhombic", "3", "Metallic", "Black", "Perfect", "Prismatic crystals, striated forms, and massive ore", ["#292d3a", "#676b7d", "#a34f33"], ["Arizona, USA", "Butte, Montana, USA", "Peru", "Philippines"], "Peru reference focus", "Metal", "A copper-arsenic sulfide common in high-sulfidation systems, joining elegant striation to major metallurgical and environmental responsibility."],
    ["luzonite", "Luzonite", ["Tetragonal copper arsenic sulfide"], "Sulfide", "Cu3AsS4", "Tetragonal", "3.5", "Metallic", "Black", "Distinct", "Massive grains and rare tetrahedral crystals", ["#5a2528", "#a7433d", "#211b27"], ["Arizona, USA", "Luzon, Philippines", "Peru", "Japan"], "Luzon, Philippines", "Fire", "A reddish copper-arsenic sulfide polymorph that shares chemistry with enargite while arranging itself in a different crystal system."],
    ["bournonite", "Bournonite", ["Cogwheel ore"], "Sulfosalt", "PbCuSbS3", "Orthorhombic", "2.5-3", "Metallic", "Gray black", "Imperfect", "Cogwheel twins, prismatic crystals, and massive grains", ["#34343d", "#77727a", "#b28f68"], ["Arizona, USA", "Mexico", "Cornwall, England", "Bolivia"], "Central European mining districts reference focus", "Metal", "Cogwheel twins of lead, copper, antimony, and sulfur, where mechanical-looking form becomes a signature of repeated crystal law."],
    ["jamesonite", "Jamesonite", ["Feather ore"], "Sulfosalt", "Pb4FeSb6S14", "Monoclinic", "2-3", "Metallic", "Gray black", "Good", "Acicular crystals, fibrous masses, and columnar aggregates", ["#3e4149", "#878895", "#b7a5a1"], ["Arizona, USA", "Mexico", "Cornwall, England", "Bolivia"], "Cornwall, England reference focus", "Metal", "Feather ore whose metallic needles bind lead, iron, antimony, and sulfur into a texture that is both soft-looking and chemically weighty."],
    ["boulangerite", "Boulangerite", ["Plumosite"], "Sulfosalt", "Pb5Sb4S11", "Orthorhombic", "2.5-3", "Metallic", "Dark gray", "Good", "Hairlike fibers, felted masses, and slender prisms", ["#424651", "#858b99", "#c1b8bd"], ["Arizona, USA", "Mexico", "France", "Bolivia"], "Molières, France reference focus", "Metal", "A fibrous lead-antimony sulfosalt whose plume-like habit makes texture the first clue and toxic-metal literacy the second."],
    ["chlorargyrite", "Chlorargyrite", ["Horn silver", "Cerargyrite"], "Halide", "AgCl", "Cubic", "1-2", "Adamantine to resinous", "White", "None", "Cubic crystals, waxy crusts, and rounded masses", ["#cfc9a2", "#f5edc9", "#8d876e"], ["Arizona, USA", "Nevada, USA", "Mexico", "Chile"], "Historic desert silver districts reference focus", "Metal", "Soft waxy silver chloride from arid oxidation zones, showing how chlorine-bearing waters can move silver into a new mineral body."],
    ["bromargyrite", "Bromargyrite", ["Bromic silver"], "Halide", "AgBr", "Cubic", "1.5-2.5", "Adamantine to waxy", "Yellowish", "None", "Cubic crystals, coatings, and rounded masses", ["#d7b75e", "#f3dd91", "#816a31"], ["Arizona, USA", "Nevada, USA", "Mexico", "Chile"], "San Onofre, Mexico reference focus", "Earth", "Honey-yellow silver bromide of dry silver districts, a halide partner to chlorargyrite with heavier bromine in the lattice."],
    ["iodargyrite", "Iodargyrite", ["Iodic silver"], "Halide", "AgI", "Hexagonal", "1-1.5", "Resinous to adamantine", "Yellow", "Distinct", "Thin hexagonal plates, crusts, and earthy masses", ["#f0bf28", "#ffe977", "#8b5c1c"], ["Arizona, USA", "Nevada, USA", "Mexico", "Australia"], "Mexico reference focus", "Earth", "A very soft yellow silver iodide completing the desert silver-halide triad and linking aridity, halogen chemistry, and precious-metal mobility."],
    ["colemanite", "Colemanite", ["Hydrated calcium borate"], "Borate", "Ca2B6O11·5H2O", "Monoclinic", "4.5", "Vitreous", "White", "Perfect", "Prismatic crystals, nodules, and massive beds", ["#f7e8d0", "#ffffff", "#b9b0cc"], ["California, USA", "Nevada, USA", "Turkey", "Argentina"], "Death Valley region, California, USA", "Earth", "Clear to white calcium borate from saline basins, preserving the concentration work of evaporation in crystal and bedded form."],
    ["ulexite", "Ulexite", ["TV rock", "Hydrated sodium calcium borate"], "Borate", "NaCaB5O6(OH)6·5H2O", "Triclinic", "2.5", "Silky", "White", "Perfect", "Parallel fibers, nodules, and compact masses", ["#fffaf0", "#e6f5ff", "#b6c1d6"], ["California, USA", "Nevada, USA", "Chile", "Argentina"], "Saline borate basins reference focus", "Metal", "Parallel fibers transmit an image through the stone, turning a desert borate into a direct lesson in structure, light, and natural fiber optics."],
    ["borax", "Borax", ["Tincal", "Hydrated sodium borate"], "Borate", "Na2B4O5(OH)4·8H2O", "Monoclinic", "2-2.5", "Vitreous", "White", "Perfect", "Prismatic crystals, crusts, and evaporite masses", ["#f2f1ed", "#cde7ef", "#a8a8bd"], ["California, USA", "Nevada, USA", "Tibet", "Turkey"], "Tincal-bearing saline lakes reference focus", "Metal", "A soft hydrated sodium borate carrying desert-lake concentration into human histories of cleaning, fluxing, glass, and trade."],
    ["kernite", "Kernite", ["Rasorite", "Hydrated sodium borate"], "Borate", "Na2B4O6(OH)2·3H2O", "Monoclinic", "2.5-3", "Vitreous to silky", "White", "Perfect", "Large cleavage crystals and fibrous masses", ["#fff9ec", "#d7eaff", "#aab5c9"], ["Kramer District, California, USA", "Argentina", "Turkey", "China"], "Kramer District, California, USA", "Metal", "Large clear cleavage masses from a buried borate basin, showing how dehydration and burial can reorganize an evaporite deposit."],
    ["trona", "Trona", ["Hydrated sodium bicarbonate carbonate"], "Carbonate", "Na3H(CO3)2·2H2O", "Monoclinic", "2.5", "Vitreous", "White", "Perfect", "Bladed crystals, fibrous layers, and massive evaporite beds", ["#ece8dc", "#cde6e6", "#9faeb1"], ["Wyoming, USA", "California, USA", "Kenya", "Turkey"], "Owens Lake, California reference focus", "Metal", "A sodium carbonate mineral of alkaline lakes and buried basins, linking evaporative concentration to glass, industry, and planetary brines."],
    ["nahcolite", "Nahcolite", ["Natural sodium bicarbonate"], "Carbonate", "NaHCO3", "Monoclinic", "2.5", "Vitreous to resinous", "White", "Perfect", "Prismatic crystals, crusts, and bedded evaporites", ["#f4f0e5", "#dcecff", "#adb6c3"], ["Colorado, USA", "California, USA", "Egypt", "Turkey"], "Green River Formation, Colorado, USA", "Metal", "Natural sodium bicarbonate from alkaline brines, bringing familiar household chemistry back into its geological source landscape."],
    ["thenardite", "Thenardite", ["Anhydrous sodium sulfate"], "Sulfate", "Na2SO4", "Orthorhombic", "2.5-3", "Vitreous to resinous", "White", "Good", "Bipyramidal crystals, crusts, and saline lake deposits", ["#f7f4e9", "#d9ebf2", "#b8b4c4"], ["California, USA", "Nevada, USA", "Chile", "Spain"], "Espartinas, Spain", "Metal", "An anhydrous sodium sulfate of dry saline ground, paired with mirabilite to teach how water content changes mineral identity."],
    ["mirabilite", "Mirabilite", ["Glauber's salt", "Hydrated sodium sulfate"], "Sulfate", "Na2SO4·10H2O", "Monoclinic", "1.5-2", "Vitreous", "White", "Perfect", "Prismatic crystals, crusts, and seasonal lake deposits", ["#eefcff", "#c3e9ff", "#9faec4"], ["Great Salt Lake, Utah, USA", "California, USA", "Canada", "Austria"], "Saline lakes and cold evaporites reference focus", "Water", "A water-rich sodium sulfate that can lose hydration in dry air, making mineral identity visibly responsive to atmosphere and temperature."],
    ["glauberite", "Glauberite", ["Sodium calcium sulfate"], "Sulfate", "Na2Ca(SO4)2", "Monoclinic", "2.5-3", "Vitreous to waxy", "White", "Perfect", "Tabular crystals, twins, and evaporite beds", ["#e8dfc9", "#f7f6ee", "#9e9ab0"], ["Arizona, USA", "California, USA", "Spain", "Chile"], "El Castellar, Spain reference focus", "Earth", "Tabular sodium-calcium sulfate from saline basins, often altered or dissolved into casts that preserve a crystal after the crystal is gone."],
    ["polyhalite", "Polyhalite", ["Hydrated potassium calcium magnesium sulfate"], "Sulfate", "K2Ca2Mg(SO4)4·2H2O", "Triclinic", "3.5", "Vitreous to resinous", "White", "Perfect", "Fibrous masses, granular beds, and rare tabular crystals", ["#d55b4e", "#f4a27c", "#75423f"], ["New Mexico, USA", "Texas, USA", "Germany", "United Kingdom"], "Permian evaporite basins reference focus", "Earth", "A multi-cation evaporite sulfate often flushed with salmon color, concentrating potassium, calcium, magnesium, sulfur, and water in one bedded mineral."],
    ["epsomite", "Epsomite", ["Epsom salt", "Hydrated magnesium sulfate"], "Sulfate", "MgSO4·7H2O", "Orthorhombic", "2-2.5", "Vitreous", "White", "Perfect", "Needles, fibrous crusts, cave efflorescences, and saline deposits", ["#f2fdff", "#cdeaff", "#a9b3cc"], ["Nevada, USA", "California, USA", "Epsom, England", "cave and mine environments worldwide"], "Epsom, England", "Water", "A highly soluble magnesium sulfate linking saline basins, caves, mine walls, and familiar bath-salt chemistry through seven waters of hydration."],
    ["bloedite", "Bloedite", ["Astrakhanite", "Hydrated sodium magnesium sulfate"], "Sulfate", "Na2Mg(SO4)2·4H2O", "Monoclinic", "2.5-3", "Vitreous", "White", "Perfect", "Short prismatic crystals, granular masses, and evaporite beds", ["#e8f4ff", "#cbd6ee", "#9698b7"], ["California, USA", "Utah, USA", "Austria", "Kazakhstan"], "Stassfurt, Germany reference focus", "Water", "A hydrated double sulfate from saline lakes and evaporite sequences, holding sodium and magnesium in one quietly translucent architecture."],
    ["chalcanthite", "Chalcanthite", ["Blue vitriol", "Hydrated copper sulfate"], "Sulfate", "CuSO4·5H2O", "Triclinic", "2.5", "Vitreous", "White to pale blue", "Imperfect", "Prismatic crystals, stalactites, and mine-wall crusts", ["#006fff", "#31d6ff", "#10308c"], ["Bisbee, Arizona, USA", "Butte, Montana, USA", "Chile", "Spain"], "Oxidizing copper mines reference focus", "Water", "A saturated blue water-soluble copper sulfate whose color is unforgettable and whose solubility makes dry display, no tasting, and clear provenance essential."],
    ["melanterite", "Melanterite", ["Hydrated iron sulfate"], "Sulfate", "FeSO4·7H2O", "Monoclinic", "2", "Vitreous", "White to greenish", "Perfect", "Prismatic crystals, stalactites, and efflorescent mine crusts", ["#83b687", "#c8e7bc", "#4f6761"], ["Arizona, USA", "Colorado, USA", "Spain", "Germany"], "Oxidizing iron-sulfide mines reference focus", "Water", "A pale green iron sulfate that forms where sulfides oxidize and moisture remains, recording active mine chemistry rather than ancient stability."],
    ["copiapite", "Copiapite", ["Hydrated iron sulfate"], "Sulfate", "Fe2+Fe3+4(SO4)6(OH)2·20H2O", "Triclinic", "2.5-3", "Pearly", "Yellow", "Perfect", "Platy crystals, granular crusts, and powdery mine coatings", ["#ffd21f", "#ffef78", "#9a6d15"], ["Arizona, USA", "Nevada, USA", "Copiapó, Chile", "Spain"], "Copiapó, Chile", "Earth", "A lemon-yellow hydrated iron sulfate of acid mine environments, visually radiant yet chemically tied to active sulfide weathering and acidity."],
    ["jarosite", "Jarosite", ["Potassium iron sulfate hydroxide"], "Sulfate", "KFe3+3(SO4)2(OH)6", "Trigonal", "2.5-3.5", "Vitreous to dull", "Yellow", "Distinct basal", "Rhombohedral crystals, crusts, and earthy masses", ["#c89205", "#f4d02f", "#6d4b12"], ["Arizona, USA", "Utah, USA", "Spain", "Mars"], "Barranco Jaroso, Spain", "Earth", "Ochre-yellow iron sulfate important in acid alteration and planetary geology, linking Arizona mine ground to mineral detections on Mars."],
    ["alunite", "Alunite", ["Potassium aluminum sulfate hydroxide"], "Sulfate", "KAl3(SO4)2(OH)6", "Trigonal", "3.5-4", "Vitreous to pearly", "White", "Perfect basal", "Rhombohedral crystals, granular masses, and altered volcanic rock", ["#efe1d2", "#fff9e8", "#c49aa0"], ["Arizona, USA", "Utah, USA", "Colorado, USA", "Italy"], "Tolfa, Italy reference focus", "Metal", "A pale sulfate of acid-sulfate volcanic alteration, mapping hot fluids, advanced argillic zones, and the chemical preparation of ore systems."],
    ["carnotite", "Carnotite", ["Potassium uranyl vanadate"], "Vanadate", "K2(UO2)2(VO4)2·3H2O", "Monoclinic", "2", "Earthy to silky", "Yellow", "Perfect", "Powdery coatings, crusts, and disseminations in sandstone", ["#ffe100", "#fff56a", "#8d6d00"], ["Arizona, USA", "Utah, USA", "Colorado, USA", "New Mexico, USA"], "Colorado Plateau, USA reference focus", "Fire", "A brilliant yellow uranium-vanadium mineral of oxidized sandstone deposits, closing the cohort with unmistakable color, regional geology, radioactivity, and the need for disciplined stewardship."]
  ];

  function block(layer, text) {
    return { layer, text };
  }

  const elementPortraits = {
    Wood: "In the 5-Elements map it moves through Wood: growth, vision, tendons, eyes, Liver/Gallbladder themes, and the courage to let life branch without forcing the branch.",
    Fire: "In the 5-Elements map it moves through Fire: warmth, Heart/Shen presence, circulation, joy, radiance, and the skill of carrying intensity without being consumed by it.",
    Earth: "In the 5-Elements map it moves through Earth: center, nourishment, digestion, memory, Spleen/Stomach steadiness, and the art of turning raw experience into usable ground.",
    Metal: "In the 5-Elements map it moves through Metal: breath, clarity, refinement, release, Lung/Large Intestine themes, and the clean edge that helps the field become precise.",
    Water: "In the 5-Elements map it moves through Water: depth, Kidney/Bladder wisdom, bones, ears, winter, fear transformed into courage, and the quiet power that returns when the system is allowed to rest."
  };

  function safetyNote(name) {
    const cautionNames = ["Galena", "Vanadinite", "Wulfenite", "Cinnabar", "Realgar", "Orpiment", "Malachite", "Azurite", "Azurmalachite", "Chrysocolla", "Native Copper", "Dioptase", "Shattuckite", "Obsidian", "Selenite", "Stibnite", "Arsenopyrite", "Crocoite", "Adamite", "Mimetite", "Pyromorphite", "Tremolite", "Chalcopyrite", "Bornite", "Covellite", "Chalcocite", "Sphalerite", "Native Sulfur", "Cuprite", "Chromite", "Pyrolusite", "Cerussite", "Uraninite", "Monazite-(Ce)", "Ajoite", "Gilalite", "Papagoite", "Plancheite", "Kinoite", "Atacamite", "Brochantite", "Libethenite", "Zincite", "Aurichalcite", "Rosasite", "Antlerite", "Spangolite", "Linarite", "Caledonite", "Clinoclase", "Olivenite", "Cornwallite", "Duftite", "Bayldonite", "Mottramite", "Descloizite", "Chenevixite", "Pharmacosiderite", "Scorodite", "Annabergite", "Erythrite", "Proustite", "Pyrargyrite", "Acanthite", "Stephanite", "Tetrahedrite", "Tennantite", "Enargite", "Luzonite", "Bournonite", "Jamesonite", "Boulangerite", "Chlorargyrite", "Bromargyrite", "Iodargyrite", "Chalcanthite", "Melanterite", "Copiapite", "Jarosite", "Carnotite"];
    if (cautionNames.includes(name)) {
      return "Safety flag: display and study only unless a trusted mineral-care reference says otherwise; avoid ingestion, elixirs, dust, acids, prolonged water exposure, or sharp broken edges as appropriate.";
    }
    return "Personal handling and study only; avoid ingestion, dust, harsh chemicals, and extreme heat unless a trusted gem-care reference confirms safety.";
  }

  function careNote(name) {
    const gentleNames = ["Selenite", "Gypsum", "Talc", "Calcite", "Dolomite", "Siderite", "Turquoise", "Opal", "Amber", "Larimar", "Rhodochrosite", "Malachite", "Azurite", "Azurmalachite", "Angelite", "Barite", "Celestine", "Cinnabar", "Realgar", "Orpiment", "Pearl", "Coral", "Jet", "Halite", "Sylvite", "Vivianite", "Adamite", "Mimetite", "Pyromorphite", "Scolecite", "Natrolite", "Heulandite", "Thomsonite", "Hemimorphite", "Zincite", "Cerussite", "Euclase", "Petalite", "Uraninite", "Monazite-(Ce)", "Ajoite", "Gilalite", "Papagoite", "Plancheite", "Kinoite", "Atacamite", "Brochantite", "Libethenite", "Aurichalcite", "Spangolite", "Linarite", "Annabergite", "Erythrite", "Chlorargyrite", "Bromargyrite", "Iodargyrite", "Colemanite", "Ulexite", "Borax", "Kernite", "Trona", "Nahcolite", "Thenardite", "Mirabilite", "Glauberite", "Polyhalite", "Epsomite", "Bloedite", "Chalcanthite", "Melanterite", "Copiapite", "Jarosite", "Carnotite"];
    if (gentleNames.includes(name)) {
      return "Gentle care: soft cloth, dry storage, no ultrasonic cleaning, and avoid prolonged water exposure.";
    }
    return "Standard gem care: store separately, avoid hard knocks, and clean gently.";
  }

  function livingPortrait(name, classGroup, chemistry, crystalSystem, hardness, habit, localities, typeLocality, element, lore) {
    return `${name} enters LAPIDIS as ${classGroup.toLowerCase()} material with the Earth-signature of ${chemistry}, a ${crystalSystem} structure, and Mohs hardness ${hardness}; it is not just a pretty object, but a formed record of pressure, chemistry, time, and place. Its body language is ${habit.toLowerCase()}, with locality threads running through ${localities.join(", ")}, and the atlas keeps ${typeLocality} as its main field-reference point for imagination and study. ${elementPortraits[element] || "In the Unified Field map it becomes a bridge between Earth fact, symbolic pattern, and personal observation."} ${lore} For Diamond Dan, this is a field portrait rather than a claim of treatment: a way to study the stone with the mind of a geologist, the eye of a gemologist, the hands of a bodyworker, and the inner listening that makes the whole map feel alive.`;
  }

  function traditionPortrait(name, element, lore) {
    return `${lore} In the LAPIDIS symbolic layer, ${name} is read through the ${element} current as a contemplative companion: something to look at, hold near, sketch, compare, and notice while the body and imagination respond. This layer is intentionally poetic and personal-study oriented; it gives the stone a felt voice without turning that voice into a medical claim.`;
  }

  function makeMineral(row) {
    const [id, name, aliases, classGroup, chemistry, crystalSystem, hardness, luster, streak, cleavage, habit, colors, localities, typeLocality, element, lore] = row;
    const meridians = elementMeridians[element] || [];
    const portrait = livingPortrait(name, classGroup, chemistry, crystalSystem, hardness, habit, localities, typeLocality, element, lore);
    const crystalTradition = traditionPortrait(name, element, lore);
    return {
      id,
      name,
      aliases,
      classGroup,
      chemistry,
      crystalSystem,
      hardness,
      luster,
      streak,
      cleavage,
      habit,
      colors,
      localities,
      typeLocality,
      livingDescription: portrait,
      safety: safetyNote(name),
      care: careNote(name),
      evidenceBlocks: [
        block("mineral_fact", `${name} is cataloged here as ${classGroup.toLowerCase()} material with chemistry ${chemistry}, ${crystalSystem} structure, Mohs hardness ${hardness}, and ${luster.toLowerCase()} luster.`),
        block("scientific_evidence", `Geology layer: ${habit}. Study localities include ${localities.join(", ")}; type-locality/reference focus: ${typeLocality}.`),
        block("traditional_tcm", `Atlas correspondence: ${element} 5-Elements phase, linked with ${meridians.join(" and ") || "field-level study"} themes in the 5-Elements map.`),
        block("traditional_crystal", crystalTradition),
        block("speculative_bridge", `LAPIDIS treats ${name}'s color, chemistry, form, and locality as symbolic design language for learning and reflection, not as medical proof.`),
        block("personal_reflection", `Diamond Dan reflection: what does ${name} reveal when Earth fact and inner pattern are viewed together?`),
        block("source_to_verify", `Expansion checkpoint: verify ${name}'s formula, type-locality wording, locality records, crystal data, and care guidance against current IMA/RRUFF or equivalent mineralogical references before treating this seed profile as source-complete.`)
      ],
      correspondences: {
        element,
        meridians,
        crystalSuitTheme: portrait,
        seedLore: lore,
        keywords: [element, classGroup, crystalSystem, ...aliases, ...localities]
      },
      expeditionHooks: {
        status: ["alexandrite", "selenite", "tanzanite", "larimar", "painite"].includes(id) ? "preview" : "locked",
        typeLocality,
        guides: [],
        shadowFacet: "",
        specimenStages
      }
    };
  }

  const minerals = seedMinerals.map(makeMineral);
  const expeditionDetails = {
    alexandrite: {
      guides: ["Siberian pine", "Ural fox", "Color-shift moth"],
      shadowFacet: "The Denier",
      trialTheme: "Learn to see change without rejecting either color of the truth.",
      beyondBelief: "The Ural Aurora, a color-change chrysoberyl for the left eye visor."
    },
    selenite: {
      guides: ["Blind cave fish", "Crystal cave spider", "Pale gypsum bloom"],
      shadowFacet: "The Fog",
      trialTheme: "Find stillness inside brightness and stop confusing clarity with force.",
      beyondBelief: "The Moon Spine, a luminous gypsum blade for the Crystal Suit spine."
    },
    tanzanite: {
      guides: ["Acacia tree", "Weaver bird", "Giraffe sentinel"],
      shadowFacet: "The Mask",
      trialTheme: "Let the performed self soften so the true blue-violet voice can emerge.",
      beyondBelief: "The Merelani Heart, a violet-blue zoisite for the chest socket."
    },
    larimar: {
      guides: ["Sea turtle", "Coconut palm", "Tropical parrot"],
      shadowFacet: "The Current",
      trialTheme: "Practice emotional flow without being swept away.",
      beyondBelief: "The Bahoruco Tide, an ocean-blue pectolite for the throat piece."
    },
    painite: {
      guides: ["Ancient elephant", "Monsoon orchid", "Firefly elder"],
      shadowFacet: "The Unseen",
      trialTheme: "Step out of hiding and let rarity become responsibility.",
      beyondBelief: "The Mogok Sovereign, a double-terminated Painite for the right shoulder pauldron."
    }
  };

  minerals.forEach((mineral) => {
    const detail = expeditionDetails[mineral.id];
    if (detail) mineral.expeditionHooks = { ...mineral.expeditionHooks, ...detail };
  });

  const batchDefinitions = [
    {
      id: "batch-01",
      number: 1,
      name: "The Founding Spectrum",
      range: [0, 50],
      theme: "Core gems, rock-forming anchors, elemental color, and the first five expedition stones.",
      method: "Establish a recognizable mineral language first: quartz families, major gem species, native elements, copper minerals, and stones already carrying strong personal resonance."
    },
    {
      id: "batch-02",
      number: 2,
      name: "Rarity, Transformation & Mineral Responsibility",
      range: [50, 100],
      theme: "Rare gems, metamorphic teachers, unusual silicates, ore minerals, and explicit safety literacy.",
      method: "Widen the field through rarity and transformation while making beauty, chemistry, fragility, and responsible handling inseparable parts of the same study."
    },
    {
      id: "batch-03",
      number: 3,
      name: "Mineral Families & Geological Architecture",
      range: [100, 150],
      theme: "Native elements, sulfides, phosphates, garnet species, feldspars, feldspathoids, amphiboles, and zeolites.",
      method: "Choose minerals in families so classification, substitution, crystal systems, metamorphic grade, and geological environments become visible as relationships rather than isolated facts."
    },
    {
      id: "batch-04",
      number: 4,
      name: "Groundwork, Pegmatites & Arizona Copper",
      range: [150, 200],
      theme: "Rock-forming foundations, clays, ores, lithium pegmatites, rare gem species, and a copper-desert finale.",
      method: "Build from the ground upward: common minerals and clays first, then resource geology and rare pegmatite chemistry, closing with Arizona-connected copper color and locality memory."
    },
    {
      id: "batch-05",
      number: 5,
      name: "Desert Waters, Silver Veins & Oxidation Fronts",
      range: [200, 250],
      theme: "Arizona and Southwest secondary copper minerals, arsenates and vanadates, historic silver-vein sulfosalts, saline-basin borates, evaporites, and active mine sulfates.",
      method: "Follow water through two opposite desert acts: concentrating dissolved ions into evaporites and transforming primary ore into vivid secondary minerals. Pair precious-metal history with explicit arsenic, lead, uranium, solubility, and stewardship literacy."
    }
  ];

  const mineralBatches = batchDefinitions.map((batch) => ({
    ...batch,
    minerals: minerals.slice(batch.range[0], batch.range[1]).map((mineral) => mineral.id)
  }));

  return {
    name: "LAPIDIS",
    tagline: "Where the Earth Reveals Itself — And So Do You",
    avatar: {
      name: "Diamond Dan",
      role: "Personal field explorer, collector, and Crystal Suit bearer",
      status: "Library-building phase"
    },
    specimenStages,
    minerals,
    mineralBatches,
    crystalSuit: {
      status: "preview",
      description: "A dormant stone shell with locked sockets for Beyond-Belief specimens. It is a future progression system, not full gameplay yet.",
      sockets: [
        { mineralId: "alexandrite", placement: "Left eye visor", ability: "Color-change perception", locked: true },
        { mineralId: "tanzanite", placement: "Chest/heart", ability: "Authentic transformation", locked: true },
        { mineralId: "selenite", placement: "Spine column", ability: "See hidden mineral veins", locked: true },
        { mineralId: "larimar", placement: "Throat piece", ability: "Speak calm truth", locked: true },
        { mineralId: "painite", placement: "Right shoulder pauldron", ability: "Carry rarity with strength", locked: true },
        { mineralId: "diamond", placement: "Crown crest", ability: "Final clarity mirror", locked: true },
        { mineralId: "moldavite", placement: "Left palm", ability: "Transform stuck field patterns", locked: true }
      ]
    },
    expeditions: ["alexandrite", "selenite", "tanzanite", "larimar", "painite"].map((id) => minerals.find((mineral) => mineral.id === id))
  };
})();

Object.assign(window.ATLAS_DATA.evidenceLabels, {
  canonical_outline: "Canonical outline",
  spiritual_tradition: "Spiritual tradition",
  source_to_verify: "Source to verify"
});

window.ATLAS_DATA.masterIndex = [
  { term: "The Twelvefold Hearth", category: "Home Realm", aliases: ["Home", "Home Hub", "Twelve Realms"], definition: "The HeartStone Atlas return-place: twelve working realms arranged at true clock positions around a White-Fire living center." },
  { term: "The Arizona Room", category: "LAPIDIS Realm", aliases: ["Arizona", "Sonoran", "Home Ground"], definition: "A Sonoran visual chamber holding every current LAPIDIS mineral with an Arizona locality connection." },
  { term: "Twelve & 144", category: "Number Chamber", aliases: ["12", "144", "Twelvefold"], definition: "The relation in which twelve differentiated fields meet themselves and one another as 144 visible cells and 78 unique sections." },
  { term: "North Star Chamber", category: "Visual North Star", aliases: ["North Star", "Visual Memory", "Method Memory"], definition: "The chamber remembering Cinnabar Vibrancy, White-Fire, correlative detail, and the measured build philosophy." },
  { term: "Immersive Mineral Reading", category: "LAPIDIS Study Mode", aliases: ["Immersive", "Sacred-Scientific", "Long Form"], definition: "The longest mineral mode, keeping mineral fact, geology, gemology, safety, tradition, speculative bridge, and reflection explicitly layered." },
  { term: "5-Elements", category: "Correspondence System", aliases: ["Five Elements", "Wu Xing"], definition: "Wood, Fire, Earth, Metal, and Water understood as five relational phases whose generating, controlling, overacting, and insulting movements organize the atlas." },
  { term: "Atlas", category: "Project Language", aliases: ["Living Atlas", "Reference"], definition: "A navigable field of relationships that can keep growing without requiring every connection to become a finished doctrine." },
  { term: "Blue", category: "Color Language", aliases: ["Ray 1", "Power"], definition: "The atlas color of field, structure, protection, disciplined force, and the TriLens question: What does this build?" },
  { term: "Breath", category: "Core Field", aliases: ["Air", "Respiration"], definition: "The living rhythm that joins body, awareness, atmosphere, water, and practice; the first scale of building before the whole universe." },
  { term: "Build", category: "Project Language", aliases: ["Power", "Structure"], definition: "To give an idea enough form, clarity, and function that it can stand, be entered, and continue evolving." },
  { term: "HeartStone Body", category: "Realm", aliases: ["Body Map", "Meridian Body", "Mineral Constellation"], definition: "The embodied HeartStone instrument where 5-Elements, Yin/Yang meridians, channel pairs, organs, emotions, body territories, and mineral correspondences can be layered in combination." },
  { term: "Arizona Field Cabinet", category: "LAPIDIS", aliases: ["Arizona Minerals", "Arizona Rockhounding"], definition: "A self-updating LAPIDIS locality cabinet collecting every atlas mineral whose study localities include Arizona." },
  { term: "Mineral Batch Ledger", category: "LAPIDIS", aliases: ["Sets of 50", "Mineral Cohorts"], definition: "The permanent record of each intentionally chosen 50-mineral expansion, including its theme, methodology, and exact members." },
  { term: "Holy Oil Room", category: "Future Realm", aliases: ["Essential Oils", "Aromatherapy"], definition: "The developing plant-chemistry and aromatherapy realm where individual oils become drops and related collections become an Anointing Mist." },
  { term: "Anointing Mist", category: "Holy Oil Room", aliases: ["Oil Collection", "Essential Oil Group"], definition: "The HeartStone name for a related gathering of essential-oil drops: lighter than a river, more coherent than a scattered collection." },
  { term: "Chakra Layer", category: "Parked Future Layer", aliases: ["Chakras", "Energy Centers"], definition: "A deliberately parked future HeartStone Body layer reserved for a later, properly paced build after the body, reflexology, and oil foundations are stable." },
  { term: "Cinnabar Vibrancy Standard", category: "Visual North Star", aliases: ["Vibrancy", "White-Fire"], definition: "High chroma held by a deep shadow anchor and a narrow white-fire highlight: saturation, contrast, and color depth working together." },
  { term: "Coherence", category: "Bridge Concept", aliases: ["Harmony", "Integration"], definition: "A state in which distinct parts retain their identities while participating in a readable, mutually supportive pattern." },
  { term: "Connection", category: "144 Heart-Field", aliases: ["Cross-Field", "Pair"], definition: "One unique meeting between two Heart-Field categories; mirrored matrix cells open the same connection rather than inventing duplicate essays." },
  { term: "Control Cycle", category: "5-Elements", aliases: ["Ke Cycle", "Restraint"], definition: "The balancing 5-Elements movement in which each phase restrains another so that no single force dominates the field." },
  { term: "Cosmic Clock", category: "144 Heart-Field", aliases: ["Spiral Clock", "Twelvefold Clock"], definition: "The twelve-position circular map aligning Heart-Field categories, trinities, rays, and meridian correspondences." },
  { term: "Crystal", category: "LAPIDIS", aliases: ["Gem", "Stone"], definition: "A solid whose ordered internal structure creates characteristic form and properties; symbolic meanings remain separately labeled from mineral facts." },
  { term: "Cycle", category: "5-Elements", aliases: ["Flow", "Movement"], definition: "A directional relationship between phases. Its visual speed, color, and direction should carry the meaning of the relationship." },
  { term: "Earth", category: "Core Field", aliases: ["Geology", "Planet"], definition: "Planetary substance and deep time expressed through rock, mineral, soil, weather, metamorphism, and living ground." },
  { term: "Field", category: "Core Field", aliases: ["Biofield", "Invisible Field"], definition: "An organizing region of influence used here across scientific, traditional, spiritual, and speculative layers with each claim clearly labeled." },
  { term: "Foundation Trinity", category: "144 Heart-Field", aliases: ["As Below", "Trinity IV"], definition: "Body, Earth, and Matter: the Heart-Field trinity in which meaning lands in substance, structure, and form." },
  { term: "Garden Trinity", category: "144 Heart-Field", aliases: ["Living Middle", "Trinity III"], definition: "Life, Plant Kingdom, and Touch: the Heart-Field trinity of living systems, green intelligence, and embodied contact." },
  { term: "Gemology", category: "LAPIDIS", aliases: ["Gem Science", "Gems"], definition: "The study and identification of gem materials, including their optical, physical, treatment, locality, durability, and care properties." },
  { term: "Generating Cycle", category: "5-Elements", aliases: ["Sheng Cycle", "Creation"], definition: "The nourishing sequence Wood to Fire to Earth to Metal to Water and back to Wood, traditionally understood as mother feeding child." },
  { term: "Geology", category: "LAPIDIS", aliases: ["Earth Science", "Rock"], definition: "The study of Earth materials, structures, processes, history, and the environments in which minerals and rocks form." },
  { term: "Harmony", category: "Project Language", aliases: ["Coherence", "Balance"], definition: "Relationship without erasure: the principle that difference, tension, and transformation can occur without the deeper field being broken." },
  { term: "Heart", category: "Core Field", aliases: ["Shen Palace", "Center"], definition: "The atlas convergence of organ, rhythm, feeling, intelligence, spiritual center, and relational field, with evidence layers kept distinct." },
  { term: "Heart-Field", category: "144 Heart-Field", aliases: ["144 Atlas", "Living Field"], definition: "The twelve-by-twelve relational matrix where twelve categories meet themselves and one another as 144 cells and 78 unique sections." },
  { term: "Insulting Cycle", category: "5-Elements", aliases: ["Wu Cycle", "Rebellion"], definition: "The reverse pathological movement in which a weakened controller is counter-attacked by the phase it would ordinarily restrain." },
  { term: "LAPIDIS", category: "Realm", aliases: ["Mineral Library", "Earth Realm"], definition: "The atlas realm where geology, mineralogy, gemology, care, lore, correspondence, reflection, and future expeditions meet." },
  { term: "Life", category: "Core Field", aliases: ["Biology", "Living Systems"], definition: "Transformation, adaptation, regeneration, symbiosis, code, and the self-organizing intelligence of organisms and ecosystems." },
  { term: "Love", category: "TriLens", aliases: ["Pink", "Healing"], definition: "The pink TriLens flame asking what a connection heals, reunites, repairs, or meets with tenderness." },
  { term: "Matter", category: "Core Field", aliases: ["Substance", "Chemistry"], definition: "Substance, structure, number, phase, geometry, and chemistry: the material close of the spiral that returns the atlas toward Cosmos." },
  { term: "Meridian", category: "Traditional TCM", aliases: ["Channel", "Qi Channel"], definition: "A traditional East Asian medicine pathway used here for educational correspondence mapping, not diagnosis or treatment." },
  { term: "Meticulous Correlation", category: "Build Principle", aliases: ["Meaningful Detail", "Correlative Detail"], definition: "The rule that visual behavior should express conceptual behavior: direction, tempo, hue, hierarchy, and motion all carry meaning." },
  { term: "Mineral", category: "LAPIDIS", aliases: ["Stone", "Specimen"], definition: "A naturally occurring crystalline substance characterized by chemistry and structure, presented in LAPIDIS with scientific facts separated from lore." },
  { term: "Mineralogy", category: "LAPIDIS", aliases: ["Mineral Science", "Crystallography"], definition: "The scientific study of minerals, including chemistry, crystal structure, physical properties, classification, formation, and occurrence." },
  { term: "North Star", category: "Visual North Star", aliases: ["Visual Memory", "Design Standard"], definition: "The living visual reference used to remember Svobodaverse identity while allowing each realm to develop its own palette and atmosphere." },
  { term: "Overacting Cycle", category: "5-Elements", aliases: ["Cheng Cycle", "Excess Control"], definition: "A control relationship becoming excessive; its beams move faster because the visual tempo mirrors the meaning of overaction." },
  { term: "Personal Reflection", category: "Evidence Layer", aliases: ["Prompt", "Self-Study"], definition: "An invitation to observe lived experience without presenting that observation as scientific evidence or medical diagnosis." },
  { term: "Plant Kingdom", category: "Core Field", aliases: ["Plants", "Green Intelligence"], definition: "Plants considered through botany, ecology, aromatherapy, herbal traditions, chemistry, food, scent, ritual, and relationship." },
  { term: "Power", category: "TriLens", aliases: ["Blue Flame", "Build"], definition: "The blue TriLens flame asking what a connection builds: capacity, structure, protection, discipline, or usable force." },
  { term: "Qi", category: "Traditional TCM", aliases: ["Chi", "Vital Movement"], definition: "A traditional Chinese medicine concept of vital activity and relational function, presented as tradition rather than reduced to a single scientific quantity." },
  { term: "Ray", category: "Spiritual Correspondence", aliases: ["Color Ray", "Resonance"], definition: "A color-coded spiritual resonance used to organize Heart-Field categories while remaining clearly labeled as spiritual tradition." },
  { term: "Reflexology", category: "Bodywork", aliases: ["Reflex Zone", "Foot Map"], definition: "A bodywork tradition using mapped pressure areas for personal study and non-diagnostic practice, with claims labeled according to evidence type." },
  { term: "Shen", category: "Traditional TCM", aliases: ["Spirit", "Heart Spirit"], definition: "The traditional TCM spirit associated with Heart, presence, consciousness, and the radiance of the person." },
  { term: "Soul Trinity", category: "144 Heart-Field", aliases: ["The Bridge", "Trinity II"], definition: "Heart, Breath-Air-Water, and Field: the Heart-Field trinity joining felt center, living medium, and invisible organization." },
  { term: "Source Trinity", category: "144 Heart-Field", aliases: ["As Above", "Trinity I"], definition: "Cosmos, Sacred, and Psyche: the Heart-Field trinity of cosmic pattern, spiritual tradition, and inner vision." },
  { term: "Speculative Bridge", category: "Evidence Layer", aliases: ["Bridge", "Hypothesis"], definition: "An integrative possibility offered for exploration, explicitly distinguished from established scientific evidence." },
  { term: "Touch", category: "Core Field", aliases: ["Bodywork", "Contact"], definition: "Embodied intelligence through hands, pressure, fascia, maps, meridians, massage, reflexology, and therapeutic relationship." },
  { term: "Traditional TCM", category: "Evidence Layer", aliases: ["Chinese Medicine", "TCM"], definition: "A traditional East Asian medicine framework presented respectfully and educationally without being mislabeled as modern biomedical proof." },
  { term: "Trinity", category: "144 Heart-Field", aliases: ["Sacred Trinity", "Threefold Group"], definition: "One of four three-category bands that gives the twelvefold Heart-Field an intelligible larger rhythm." },
  { term: "Vibrancy", category: "Visual North Star", aliases: ["Chroma", "Brilliancy"], definition: "Color depth produced by saturated hue, dark anchoring contrast, and precise white-fire light rather than indiscriminate brightness." },
  { term: "Water", category: "5-Elements", aliases: ["Kidney", "Winter"], definition: "The 5-Elements phase of winter, depth, storage, Kidney and Bladder correspondences, fear and wisdom, and the capacity to return inward." },
  { term: "White-Fire", category: "Visual North Star", aliases: ["Pearl Core", "Source Light"], definition: "A narrow pearl-white center or highlight that makes saturated color feel crystalline, lucid, and internally illuminated." },
  { term: "Wisdom", category: "TriLens", aliases: ["Gold Flame", "Revelation"], definition: "The gold TriLens flame asking what a connection reveals: pattern, truth, coherence, source memory, or new understanding." }
];

window.ATLAS_DATA.reflexologyAtlas = (() => {
  const pointRows = [
    ["foot-brain", "Brain / Head", "feet", "Head, brain, and cranial field", "Toe pads and tips", "Both", 118, 66, 164, 645],
    ["foot-pituitary", "Pituitary", "feet", "Traditional endocrine master-point correspondence", "Center of the great toe pad", "Both", 118, 91, 166, 632],
    ["foot-eyes", "Eyes", "feet", "Eye reflex correspondence", "Base of second and third toes", "Both", 124, 124, 174, 620],
    ["foot-ears", "Ears", "feet", "Ear reflex correspondence", "Base of fourth and fifth toes", "Both", 96, 128, 156, 618],
    ["foot-neck", "Neck", "feet", "Neck and cervical correspondence", "Base of the great toe", "Both", 130, 145, 177, 610],
    ["foot-thyroid", "Thyroid / Throat", "feet", "Throat and thyroid correspondence", "Great-toe base and first metatarsal region", "Both", 139, 166, 178, 598],
    ["foot-lungs", "Lungs / Chest", "feet", "Chest and lung field", "Ball of the foot", "Both", 125, 196, 166, 579],
    ["foot-heart", "Heart", "feet", "Traditional heart reflex", "Left ball of foot", "Left", 126, 216, 168, 570],
    ["foot-liver", "Liver", "feet", "Traditional liver reflex", "Right upper arch", "Right", 276, 238, 232, 555],
    ["foot-stomach", "Stomach", "feet", "Digestive reflex field", "Upper left arch", "Left", 126, 250, 174, 548],
    ["foot-pancreas", "Pancreas", "feet", "Pancreatic digestive correspondence", "Upper inner arch", "Both", 137, 267, 183, 540],
    ["foot-spleen", "Spleen", "feet", "Traditional spleen reflex", "Left outer upper arch", "Left", 103, 270, 159, 540],
    ["foot-adrenals", "Adrenals", "feet", "Adrenal correspondence", "Upper center arch", "Both", 129, 290, 180, 527],
    ["foot-kidneys", "Kidneys", "feet", "Kidney reflex correspondence", "Center of arch", "Both", 129, 318, 181, 510],
    ["foot-spine", "Spine", "feet", "Spinal column correspondence", "Medial edge from great toe to heel", "Both", 151, 300, 190, 500],
    ["foot-small-intestine", "Small Intestine", "feet", "Lower digestive field", "Lower central arch", "Both", 127, 352, 184, 476],
    ["foot-colon", "Colon", "feet", "Ascending, transverse, descending, and sigmoid reflex pathway", "Perimeter of lower arch", "Both", 116, 378, 177, 462],
    ["foot-bladder", "Bladder", "feet", "Bladder reflex correspondence", "Center of heel", "Both", 130, 430, 182, 438],
    ["foot-sciatic", "Sciatic / Pelvic Line", "feet", "Pelvic and sciatic correspondence", "Heel rim and ankle line", "Both", 130, 462, 180, 420],

    ["hand-brain", "Brain / Head", "hands", "Head and brain correspondence", "Finger and thumb tips", "Both", 112, 74, 93, 305],
    ["hand-sinuses", "Sinuses", "hands", "Sinus correspondence", "Finger pads", "Both", 123, 101, 96, 296],
    ["hand-eyes", "Eyes", "hands", "Eye reflex correspondence", "Upper index and middle finger bases", "Both", 122, 137, 104, 286],
    ["hand-ears", "Ears", "hands", "Ear reflex correspondence", "Ring and little finger bases", "Both", 93, 145, 89, 283],
    ["hand-neck", "Neck", "hands", "Neck and cervical correspondence", "Thumb base", "Both", 148, 165, 112, 273],
    ["hand-lungs", "Lungs / Chest", "hands", "Chest and lung field", "Upper palm", "Both", 121, 206, 110, 255],
    ["hand-heart", "Heart", "hands", "Traditional heart reflex", "Left upper palm", "Left", 120, 225, 112, 248],
    ["hand-liver", "Liver", "hands", "Traditional liver reflex", "Right upper-mid palm", "Right", 281, 241, 288, 242],
    ["hand-stomach", "Stomach", "hands", "Digestive reflex field", "Center-left palm", "Left", 124, 259, 115, 237],
    ["hand-kidneys", "Kidneys", "hands", "Kidney correspondence", "Center-lower palm", "Both", 126, 292, 116, 224],
    ["hand-spine", "Spine", "hands", "Spinal correspondence", "Thumb-side edge", "Both", 151, 245, 123, 238],
    ["hand-colon", "Colon", "hands", "Colon pathway correspondence", "Lower palm perimeter", "Both", 121, 327, 113, 208],

    ["ear-shen-men", "Shen Men", "ears", "Traditional auricular calming and integration point", "Triangular fossa", "Both", 122, 124, 151, 67],
    ["ear-point-zero", "Point Zero", "ears", "Traditional auricular homeostatic center", "Root of helix", "Both", 135, 215, 149, 78],
    ["ear-sympathetic", "Sympathetic / Autonomic", "ears", "Traditional autonomic correspondence", "Junction of inferior antihelix and concha", "Both", 117, 245, 146, 83],
    ["ear-thalamus", "Thalamus", "ears", "Traditional sensory integration correspondence", "Inner antitragus region", "Both", 122, 310, 150, 91],
    ["ear-lung", "Lung", "ears", "Auricular lung correspondence", "Cavum concha", "Both", 137, 265, 145, 87],
    ["ear-heart", "Heart", "ears", "Auricular heart correspondence", "Lower cavum concha", "Both", 143, 286, 147, 91],
    ["ear-liver", "Liver", "ears", "Auricular liver correspondence", "Cymba concha", "Both", 139, 231, 145, 82],
    ["ear-kidney", "Kidney", "ears", "Auricular kidney correspondence", "Upper cymba concha", "Both", 137, 199, 147, 75],
    ["ear-stomach", "Stomach", "ears", "Auricular stomach correspondence", "Helix root region", "Both", 150, 221, 151, 80],
    ["ear-endocrine", "Endocrine", "ears", "Traditional endocrine correspondence", "Intertragic notch", "Both", 119, 329, 147, 95],
    ["ear-occiput", "Occiput", "ears", "Posterior head correspondence", "Antitragus", "Both", 104, 299, 143, 90],
    ["ear-cervical", "Cervical Spine", "ears", "Cervical correspondence", "Lower antihelix", "Both", 112, 270, 143, 86],

    ["face-yintang", "Yintang", "face", "Traditional extra point between the eyebrows", "Glabella, midpoint between eyebrows", "Center", 200, 118, 200, 62],
    ["face-taiyang", "Taiyang", "face", "Traditional extra point at temple region", "Temple depression", "Both", 145, 145, 165, 68],
    ["face-li20", "LI20 Yingxiang", "face", "Large Intestine channel point beside the nose", "Nasolabial groove beside nostril", "Both", 176, 198, 188, 79],
    ["face-st2", "ST2 Sibai", "face", "Stomach channel point beneath the eye", "Infraorbital region", "Both", 168, 164, 180, 72],
    ["face-st4", "ST4 Dicang", "face", "Stomach channel point beside the mouth", "Corner of mouth region", "Both", 172, 227, 185, 83],
    ["face-gb14", "GB14 Yangbai", "face", "Gallbladder channel point above the eyebrow", "Forehead above pupil", "Both", 164, 126, 176, 64],

    ["source-lu9", "LU9 Taiyuan", "source", "Lung Yuan-Source point", "Radial wrist crease", "Both", 101, 302, 99, 285],
    ["source-li4", "LI4 Hegu", "source", "Large Intestine Yuan-Source point", "Dorsum of hand between thumb and index metacarpals", "Both", 112, 272, 105, 296],
    ["source-st42", "ST42 Chongyang", "source", "Stomach Yuan-Source point", "Dorsum of foot", "Both", 122, 421, 164, 643],
    ["source-sp3", "SP3 Taibai", "source", "Spleen Yuan-Source point", "Medial forefoot", "Both", 142, 409, 181, 638],
    ["source-ht7", "HT7 Shenmen", "source", "Heart Yuan-Source point", "Ulnar wrist crease", "Both", 91, 313, 95, 287],
    ["source-si4", "SI4 Wangu", "source", "Small Intestine Yuan-Source point", "Ulnar border of hand", "Both", 88, 287, 92, 295],
    ["source-bl64", "BL64 Jinggu", "source", "Bladder Yuan-Source point", "Lateral foot below fifth metatarsal", "Both", 101, 428, 153, 640],
    ["source-ki3", "KI3 Taixi", "source", "Kidney Yuan-Source point", "Between medial malleolus and Achilles tendon", "Both", 147, 445, 183, 622],
    ["source-pc7", "PC7 Daling", "source", "Pericardium Yuan-Source point", "Center of wrist crease", "Both", 101, 322, 101, 286],
    ["source-tb4", "TB4 Yangchi", "source", "Triple Burner Yuan-Source point", "Dorsal wrist crease", "Both", 113, 326, 103, 288],
    ["source-gb40", "GB40 Qiuxu", "source", "Gallbladder Yuan-Source point", "Anterior-inferior to lateral ankle", "Both", 101, 447, 151, 626],
    ["source-lv3", "LV3 Taichong", "source", "Liver Yuan-Source point", "Dorsum of foot between first and second metatarsals", "Both", 137, 426, 178, 640]
  ];

  const domainLanguage = {
    feet: "plantar reflexology, where the feet are read as a whole-body correspondence map shaped by longitudinal zones, transverse landmarks, tissue quality, and the lived experience of touch",
    hands: "palmar reflexology, where a compact and accessible map supports comparison, self-study, and sessions in which the feet are unavailable or need a gentler alternative",
    ears: "auricular correspondence traditions, where the external ear is studied as a microsystem and precise cartilage landmarks matter more than a generalized dot on a diagram",
    face: "traditional facial acupressure, where surface anatomy, bilateral comparison, channel context, and very light contact establish a careful educational practice",
    source: "traditional Yuan-Source point theory, where each point belongs to a named primary channel and cannot be understood fully apart from that channel's pathway and classical framework"
  };

  function extendedPointProfile(id, name, domain, corresponds, location, side) {
    const bilateral = side === "Both"
      ? "Because this record is bilateral, compare left and right without assuming that difference automatically means dysfunction."
      : side === "Center"
        ? "Because this is a midline landmark, center it from stable anatomical references rather than estimating from the edge of the diagram."
        : `This record is mapped on the ${side.toLowerCase()} side; laterality is part of the traditional map and should be noted explicitly.`;
    const channelBoundary = domain === "source" || domain === "face"
      ? "This is a traditional point-location study record. It does not replace formal acupuncture education, current point-location standards, or professional scope-of-practice requirements."
      : "This is a reflexology correspondence record. Tenderness, texture, temperature, or emotional response may guide observation and conversation, but they do not establish an organ diagnosis.";
    return {
      orientation: `${name} is held inside ${domainLanguage[domain]}. Its principal atlas correspondence is ${corresponds.toLowerCase()}. The purpose of the profile is to make the map more precise, not to make the claim larger than its evidence layer.`,
      landmark: `Begin with the written landmark: ${location}. Locate neighboring bones, joints, creases, pads, cartilage, or soft-tissue boundaries before referring back to the colored point. The picture is a study aid; the body itself is the primary surface being observed.`,
      comparison: `${bilateral} Compare broad pressure, light pressure, stationary contact, and slow movement separately, because each can reveal a different tactile quality. Record what is felt before interpreting what it might mean.`,
      sessionStudy: `A useful session note for ${name} includes side, contact method, pressure level, tissue tone, temperature, sensitivity, visible skin condition, the receiver's own words, and any change after the contact is released. Repeat observations over time are more informative than one dramatic moment.`,
      integration: `To integrate this point with the HeartStone Atlas, compare its ${domain} location with the relevant organ or body territory, its linked 5-Elements phase when one is established, nearby meridian routes, and minerals or oils held in the same symbolic field. Keep each layer visibly labeled so correspondence can deepen without becoming diagnosis.`,
      evidenceBoundary: channelBoundary,
      prompt: `Reflection: what changes when ${name} is approached as a place to listen carefully rather than a point that must immediately explain something?`
    };
  }

  const points = pointRows.map(([id, name, domain, corresponds, location, side, x, y, bodyX, bodyY]) => ({
    id,
    name,
    domain,
    corresponds,
    location,
    side,
    x,
    y,
    bodyAnchor: [bodyX, bodyY],
    layer: domain === "source" || domain === "face" ? "traditional_tcm" : "bodywork_reflexology",
    extendedProfile: extendedPointProfile(id, name, domain, corresponds, location, side)
  }));

  return {
    domains: [
      { id: "feet", name: "Feet", subtitle: "Plantar reflex map", color: "#22d3ee" },
      { id: "hands", name: "Hands", subtitle: "Palmar reflex map", color: "#ff35a8" },
      { id: "ears", name: "Ears", subtitle: "Auricular correspondence", color: "#8d45ff" },
      { id: "face", name: "Face", subtitle: "Facial acupressure landmarks", color: "#ffc928" },
      { id: "source", name: "Yuan-Source", subtitle: "Twelve primary source points", color: "#00bf68" }
    ],
    concepts: [
      { name: "Reflexology", text: "A family of bodywork traditions mapping areas of the feet and hands to wider body territories. Practical study includes location, zone relationships, tissue quality, pressure response, session notation, and the receiver's own language. The atlas remembers these as educational correspondence maps and never treats sensitivity as diagnostic proof." },
      { name: "Yuan-Source Points", text: "In traditional channel theory, each of the twelve primary meridians has a Yuan-Source point associated with the channel's original qi. Their meaning belongs to the wider channel system, point combinations, and a named traditional framework; the atlas therefore separates them from reflexology even when both are shown on the same HeartStone Body." },
      { name: "Five Shu / Transport Points", text: "Traditional Jing-Well, Ying-Spring, Shu-Stream, Jing-River, and He-Sea families describe changing qualities of movement along channels from distal limbs inward. They are a relational classification system rather than five interchangeable pressure points. Detailed point-by-point expansion remains a source-checked future pass." },
      { name: "Conception Vessel / Ren Mai", text: "A traditional extraordinary vessel associated with the anterior midline and often described as the Sea of Yin channels. The current body route is a visual study scaffold; formal point location, internal pathways, indications, cautions, and lineage-specific interpretation require dedicated references." },
      { name: "Governing Vessel / Du Mai", text: "A traditional extraordinary vessel associated with the posterior midline and often described as the Sea of Yang channels. Its visible atlas line remembers broad orientation while leaving exact point anatomy and clinical interpretation to a later standards-based expansion." }
    ],
    centralVessels: [
      { id: "conception", name: "Conception Vessel", chineseName: "Ren Mai", polarity: "Yin", surface: "front", color: "#ff4fb3", description: "Anterior midline extraordinary vessel; educational schematic only." },
      { id: "governing", name: "Governing Vessel", chineseName: "Du Mai", polarity: "Yang", surface: "back", color: "#22d3ee", description: "Posterior midline extraordinary vessel; educational schematic only." }
    ],
    points
  };
})();

window.ATLAS_DATA.holyOilRoom = {
  name: "The Holy Oil Room",
  collectionName: "The Anointing Mist",
  subtitle: "Drops of plant chemistry, touch, element, memory, and sacred atmosphere.",
  status: "Seed chamber",
  elementMists: window.ATLAS_DATA.elements.map((element) => ({
    element: element.name,
    color: element.color,
    oils: element.oils,
    meridians: [element.yinOrgan, element.yangOrgan],
    reflection: element.reflection
  }))
};

window.ATLAS_DATA.heartField144 = (() => {
  const trinityDescriptions = {
    "I - Source": "As Above - spirit, cosmic pattern, and inner vision.",
    "II - Soul": "The Bridge - heart, breath-air-water, and invisible field.",
    "III - Garden": "The Living Middle - living world, plant kingdom, and sacred touch.",
    "IV - Foundation": "As Below - body, Earth, and matter landing in form."
  };

  const categoryRows = [
    [1, "cosmos", "COSMOS", "COSMOS", "Gallbladder (GB)", "12 o'clock", "Ray 5 - Green", "I - Source", "#00b866", ["Astrology", "metaphysics", "astronomy", "dark matter", "dark energy", "black holes", "exogeology", "astrobiology", "numerology", "morphic resonance"], ["Ken Wilber", "Christopher Hills", "Elizabeth Clare Prophet", "The Kybalion", "Rupert Sheldrake"], "The universe reading itself through astrology, metaphysics, astronomy, number, dark matter, dark energy, and cosmic pattern."],
    [2, "sacred", "SACRED", "SACRED", "Liver (LV)", "1 o'clock", "Ray 2 - Yellow", "I - Source", "#ffc928", ["Christianity", "Buddhism", "I AM Activity", "Temple of the Presence", "Summit Lighthouse", "Yoga", "Qigong", "Four Agreements", "transfiguration", "prayer"], ["Huang Di Nei Jing", "Elizabeth Clare Prophet", "Guy and Edna Ballard", "Alice Christensen", "Don Miguel Ruiz"], "The sacred traditions meeting as living technologies of illumination, practice, transformation, prayer, and embodied wisdom."],
    [3, "psyche", "PSYCHE", "PSYCHE", "Lung (LU)", "2 o'clock", "Ray 4 - White", "I - Source", "#f8fafc", ["psychology", "psychiatry", "neuroscience", "Jung", "Maslow", "somatics", "Hero's Journey", "kinesiology", "placebo", "psychoneuroimmunology"], ["Carl Jung", "Abraham Maslow", "Bessel van der Kolk", "Joseph Campbell", "Ken Wilber"], "The mind seeing itself through psychology, archetype, trauma, nervous system, developmental ascent, and the mythic journey of becoming."],
    [4, "heart", "HEART", "HEART", "Heart (HT)", "3 o'clock", "Ray 3 - Pink", "II - Soul", "#ff35a8", ["heart science", "neurocardiology", "HRV coherence", "biofield", "Vogel crystals", "cacao", "Yoga of the Heart", "TCM Shen"], ["HeartMath Institute", "Richard Gerber", "Marcel Vogel", "David Wolfe", "Alice Christensen"], "The heart as supreme convergence: organ, field generator, Shen palace, secret chamber, rhythmic intelligence, and living center."],
    [5, "breath-air-water", "BREATH, AIR & WATER", "BREATH-AIR-WATER", "Small Intestine (SI)", "4 o'clock", "Ray 7 - Violet", "II - Soul", "#8d45ff", ["pranayama", "James Nestor", "Wim Hof", "Holotropic Breathwork", "Buteyko", "coherent breathing", "Bohr effect", "nasal nitric oxide", "Fourth Phase water", "hydrotherapy"], ["James Nestor", "Wim Hof", "Stanislav Grof", "Gerald Pollack", "Masaru Emoto"], "Air as elemental medium, breath as conscious movement through a living vessel, and water as the receptive matrix of life."],
    [6, "field", "FIELD", "FIELD", "Bladder (BL)", "5 o'clock", "Ray 1 - Blue", "II - Soul", "#176bff", ["physics", "quantum physics", "geophysics", "Schumann resonance", "biofield", "biophotons", "Kirlian photography", "plasma", "Bose-Einstein condensate", "nanoscience"], ["David Bohm", "Fritz-Albert Popp", "HeartMath Institute", "Ervin Laszlo", "Konstantin Korotkov"], "The invisible organizing presence: electromagnetic, morphic, bioelectric, quantum, geophysical, and luminous fields behind form."],
    [7, "life", "LIFE", "LIFE", "Kidney (KD)", "6 o'clock", "Secret Ray 3", "III - Garden", "#22c55e", ["biology", "quantum biology", "epigenetics", "microbiology", "cell biology", "animals", "metamorphosis", "DNA", "Gaia hypothesis", "soil microbiome"], ["Bruce Lipton", "Gregory Engel", "James Lovelock", "Lynn Margulis", "Suzanne Simard"], "Life as transformation, adaptation, code, regeneration, symbiosis, metamorphosis, and the living intelligence of Earth."],
    [8, "plant-kingdom", "PLANT KINGDOM", "PLANT KINGDOM", "Pericardium (PC)", "7 o'clock", "Ray 5 alt - Green", "III - Garden", "#00c98a", ["aromatherapy", "Aroma Acupoint Therapy", "Bach flowers", "herbology", "plant consciousness", "soil science", "permaculture", "spagyric alchemy", "phytochemistry"], ["Gabriel Mojay", "Edward Bach", "Paracelsus", "Cleve Backster", "Suzanne Simard"], "Plants as medicine, scent, food, signal, chemistry, ritual, soil intelligence, and green speech rising from Earth."],
    [9, "touch", "TOUCH", "TOUCH", "Triple Warmer (TW)", "8 o'clock", "Ray 6 - Purple/Gold", "III - Garden", "#a855f7", ["reflexology", "acupuncture", "acupressure", "massage", "Rolfing", "Feldenkrais", "Reiki", "craniosacral", "polarity therapy", "Tui Na", "myofascial release", "Watsu"], ["Paul Nogier", "Ida Rolf", "Mikao Usui", "Bruce Berger", "Randolph Stone"], "The hands, pressure, contact, maps, fascia, water, and meridians meeting as embodied intelligence."],
    [10, "body", "BODY", "BODY", "Stomach (ST)", "9 o'clock", "Ray 1 alt - Blue", "IV - Foundation", "#13bce6", ["diet", "food", "fitness", "bodybuilding", "raw foods", "fasting", "asana", "TCM dietary therapy", "mineralization", "traditional diets"], ["David Wolfe", "Gabriel Cousens", "Arnold Schwarzenegger", "Ann Wigmore", "Weston A. Price"], "The trained, nourished, fasting, strengthening, breathing, eating body as temple, instrument, and physical mastery field."],
    [11, "earth", "EARTH", "EARTH", "Spleen (SP)", "10 o'clock", "Secret Ray 4", "IV - Foundation", "#e7b51f", ["gemology", "geology", "mineralogy", "petrology", "volcanology", "metamorphism", "meteorology", "natural phenomena", "exogeology", "metallurgy"], ["Melody", "Robert Simmons", "Naisha Ahsian", "Marcel Vogel", "geology reference texts"], "Earth remembering through stone, mineral, soil, volcano, weather, metal, metamorphism, and deep planetary time."],
    [12, "matter", "MATTER", "MATTER", "Large Intestine (LI)", "11 o'clock", "Ray 7 - Violet", "IV - Foundation", "#8d45ff", ["chemistry", "alchemy", "sublimation", "mathematics", "sacred geometry", "numerology", "plasma", "Bose-Einstein condensate", "dark matter", "nanochemistry"], ["Paracelsus", "mathematics traditions", "alchemy traditions", "sacred geometry sources", "chemistry reference texts"], "Matter as chemistry, number, geometry, alchemy, phase change, substance, structure, and the spiral close back to cosmos."]
  ];

  const categories = categoryRows.map(([number, id, name, matrixLabel, meridian, clockPosition, ray, trinity, color, domains, sourceSeeds, fieldPortrait]) => ({
    number,
    id,
    name,
    matrixLabel,
    meridian,
    clockPosition,
    ray,
    trinity,
    color,
    domains,
    sourceSeeds,
    fieldPortrait,
    evidenceBlocks: [
      { layer: "canonical_outline", text: `Category #${number} in the 144 Heart-Field Atlas: ${name}, ${meridian}, ${clockPosition}, ${ray}, ${trinity}.` },
      { layer: "traditional_tcm", text: `${name} is threaded through the TCM meta-spine by way of ${meridian}. This is a correspondence and study map, not a diagnostic claim.` },
      { layer: "spiritual_tradition", text: `${name} belongs to ${trinity}: ${trinityDescriptions[trinity]} Its ray resonance is ${ray}.` },
      { layer: "source_to_verify", text: `Source seeds for later expansion: ${sourceSeeds.join(", ")}.` },
      { layer: "personal_reflection", text: `Reflection: how does ${name} show you one window into the same living field?` }
    ]
  }));

  const categoryById = Object.fromEntries(categories.map((category) => [category.id, category]));

  const selfPortraitRows = [
    ["sp-01", 1, "COSMOS Knows Itself", "cosmos"],
    ["sp-02", 2, "SACRED Meets Itself", "sacred"],
    ["sp-03", 3, "PSYCHE Sees Itself", "psyche"],
    ["sp-04", 4, "HEART Beats Itself", "heart"],
    ["sp-05", 5, "BREATH, AIR and WATER Flow", "breath-air-water"],
    ["sp-06", 6, "FIELD Reveals Itself", "field"],
    ["sp-07", 7, "LIFE Transforms Itself", "life"],
    ["sp-08", 8, "PLANT KINGDOM Speaks", "plant-kingdom"],
    ["sp-09", 9, "TOUCH Meets Itself", "touch"],
    ["sp-10", 10, "BODY Masters Itself", "body"],
    ["sp-11", 11, "EARTH Remembers", "earth"],
    ["sp-12", 12, "MATTER Completes the Circle - and Spirals", "matter"]
  ];

  const selfPortraits = selfPortraitRows.map(([id, number, title, categoryId]) => {
    const category = categoryById[categoryId];
    return {
      id,
      type: "self",
      number,
      title,
      pairLabel: `${category.matrixLabel} × ${category.matrixLabel}`,
      categoryIds: [categoryId],
      categories: [category.name],
      trinityNames: [category.trinity],
      rays: [category.ray],
      meridians: [category.meridian],
      rank: "",
      isOddball: false,
      color: category.color,
      fieldPortrait: `${title} is the diagonal self-portrait of ${category.name}: the place where the field is met in itself before it enters relationship. ${category.fieldPortrait}`,
      oddballPrompt: "Self-portrait chapter: no required oddball finding yet; the diagonal establishes identity before crossing.",
      practicalIntegration: `Practice meeting ${category.name} directly: one page of observation, one embodied practice, and one question that lets the field answer back.`,
      sourceSeeds: category.sourceSeeds,
      evidenceBlocks: [
        { layer: "canonical_outline", text: `${title} is Self-Portrait ${String(number).padStart(2, "0")} from the v3.2 archive: the diagonal of the 12x12 matrix.` },
        { layer: "traditional_tcm", text: `${category.name} maps to ${category.meridian} in the twelve-fold TCM spine.` },
        { layer: "spiritual_tradition", text: `${category.trinity} / ${category.ray}.` },
        { layer: "source_to_verify", text: `Expansion source seeds: ${category.sourceSeeds.join(", ")}.` },
        { layer: "personal_reflection", text: `What does ${category.name} reveal when it is allowed to speak in its own language first?` }
      ]
    };
  });

  const connectionRows = [
    [1, "cosmos", "sacred", "The Cosmic Architecture of the Sacred", "Top 7"],
    [2, "cosmos", "psyche", "The Starry Mind", ""],
    [3, "cosmos", "heart", "The Sun and Its Mirror", ""],
    [4, "cosmos", "breath-air-water", "Lunar Tides and Cellular Water", ""],
    [5, "cosmos", "field", "The Music of the Spheres", ""],
    [6, "cosmos", "life", "Biological Rhythms and Astronomical Clocks", ""],
    [7, "cosmos", "plant-kingdom", "Planetary Herbs and Star-Ruled Roots", "Atypical / Oddball"],
    [8, "cosmos", "touch", "The Astrological Body", ""],
    [9, "cosmos", "body", "Eat by the Stars", "Atypical"],
    [10, "cosmos", "earth", "Every Atom Born in a Star", ""],
    [11, "cosmos", "matter", "The Mathematics of the Cosmos", "Top 3"],
    [12, "sacred", "psyche", "The Psychology of God-Consciousness", "Top 3"],
    [13, "sacred", "heart", "The Secret Chamber and the Sacred Flame", ""],
    [14, "sacred", "breath-air-water", "Breath as Decree, Water as Sacrament", ""],
    [15, "sacred", "field", "Let There Be Light: The First Photon", "Atypical / Oddball"],
    [16, "sacred", "life", "Metamorphosis as Resurrection", ""],
    [17, "sacred", "plant-kingdom", "Holy Plants and Sacred Smoke", "Atypical"],
    [18, "sacred", "touch", "The Laying On of Hands", ""],
    [19, "sacred", "body", "The Temple Body", ""],
    [20, "sacred", "earth", "Holy Ground", ""],
    [21, "sacred", "matter", "The Great Work as Spiritual Alchemy", ""],
    [22, "psyche", "heart", "The Intelligence of the Feeling Body", ""],
    [23, "psyche", "breath-air-water", "The Breath That Thinks", ""],
    [24, "psyche", "field", "The Observer Effect in Living Consciousness", ""],
    [25, "psyche", "life", "The Epigenetic Mind", ""],
    [26, "psyche", "plant-kingdom", "The Flower and the Wound", ""],
    [27, "psyche", "touch", "Hands That Know the Story", ""],
    [28, "psyche", "body", "Mind Sculpts Muscle", "Top 12"],
    [29, "psyche", "earth", "The Lithium Field", "Atypical / Oddball"],
    [30, "psyche", "matter", "Sacred Geometry as the Unconscious Language", "Top 12"],
    [31, "heart", "breath-air-water", "The Ocean in the Chest", ""],
    [32, "heart", "field", "The Vibrational Heart", "SUPREME CONNECTION #1 - The Atlas in One"],
    [33, "heart", "life", "The First Organ to Form", ""],
    [34, "heart", "plant-kingdom", "Cacao, Rose, and the Heart's Botanicals", ""],
    [35, "heart", "touch", "Polarity and the Cardiac Field", ""],
    [36, "heart", "body", "Training the Physical Heart", ""],
    [37, "heart", "earth", "The Mineral Heart", "Top 12"],
    [38, "heart", "matter", "The Chemistry of Love", ""],
    [39, "breath-air-water", "field", "Prana, Biophotons, and the Physics of Breath", ""],
    [40, "breath-air-water", "life", "The First Breath of Life", "Top 5"],
    [41, "breath-air-water", "plant-kingdom", "The Breathing Forest", ""],
    [42, "breath-air-water", "touch", "The Touch of the Tide", ""],
    [43, "breath-air-water", "body", "The Elite Athlete's Hidden Variable", ""],
    [44, "breath-air-water", "earth", "The Earth Breathes", "Atypical / Oddball"],
    [45, "breath-air-water", "matter", "CO2: The Misunderstood Molecule", "Top 12"],
    [46, "field", "life", "Biophotons and the Morphic Field", ""],
    [47, "field", "plant-kingdom", "The Living Light of Plants", ""],
    [48, "field", "touch", "Biofield as the Body's Largest Organ", "Top 12"],
    [49, "field", "body", "The Bioelectric Training Body", ""],
    [50, "field", "earth", "Crystal Electrodynamics and the Planetary Biofield", ""],
    [51, "field", "matter", "Quantum Chemistry: Physics and Matter at the Threshold", ""],
    [52, "life", "plant-kingdom", "The Underground Mind", ""],
    [53, "life", "touch", "The Biology of Healing Contact", ""],
    [54, "life", "body", "Epigenetic Fitness", "Top 12"],
    [55, "life", "earth", "The Living Planet", "Top 7"],
    [56, "life", "matter", "Chemistry Is Biology's Mother Tongue", ""],
    [57, "plant-kingdom", "touch", "Aroma Acupoint Therapy: The Medicine in Plant Hands", "Top 5"],
    [58, "plant-kingdom", "body", "You Are What the Soil Ate", ""],
    [59, "plant-kingdom", "earth", "From Volcanic Ash to Healing Root", ""],
    [60, "plant-kingdom", "matter", "Phytochemistry: Plants as Living Laboratories", ""],
    [61, "touch", "body", "Manual Mastery and the Athletic Body", ""],
    [62, "touch", "earth", "Stone Medicine: Geological Bodywork", ""],
    [63, "touch", "matter", "Pressure, Piezoelectricity, and Chemical Cascade", "Atypical"],
    [64, "body", "earth", "You Are Made of Stars and Stone", ""],
    [65, "body", "matter", "The Biochemistry of the Trained Body", ""],
    [66, "earth", "matter", "Geological Alchemy", ""]
  ];

  function rankFromNotes(notes) {
    if (notes.includes("SUPREME")) return "Supreme";
    if (notes.includes("Top 3")) return "Top 3";
    if (notes.includes("Top 5")) return "Top 5";
    if (notes.includes("Top 7")) return "Top 7";
    if (notes.includes("Top 12")) return "Top 12";
    return "";
  }

  function unique(values) {
    return [...new Set(values.filter(Boolean))];
  }

  const connections = connectionRows.map(([number, leftId, rightId, title, notes]) => {
    const left = categoryById[leftId];
    const right = categoryById[rightId];
    const rank = rankFromNotes(notes);
    const isOddball = /Atypical|Oddball/i.test(notes);
    const id = `connection-${String(number).padStart(2, "0")}`;
    const pairLabel = `${left.matrixLabel} × ${right.matrixLabel}`;
    const sourceSeeds = unique([...left.sourceSeeds.slice(0, 3), ...right.sourceSeeds.slice(0, 3)]);
    const trinityNames = unique([left.trinity, right.trinity]);
    const rays = unique([left.ray, right.ray]);
    const meridians = unique([left.meridian, right.meridian]);
    return {
      id,
      type: "connection",
      number,
      title,
      pairLabel,
      categoryIds: [leftId, rightId],
      categories: [left.name, right.name],
      trinityNames,
      rays,
      meridians,
      rank,
      notes,
      isSupreme: number === 32,
      isOddball,
      color: number === 32 ? "#ec4899" : left.color,
      fieldPortrait: `${pairLabel} - ${title} is Connection #${String(number).padStart(2, "0")} in the 144 Heart-Field. It brings ${left.name.toLowerCase()} and ${right.name.toLowerCase()} into one relational chamber, treating their overlap as a living study field rather than a finished doctrine.`,
      oddballPrompt: isOddball ? "Atypical/Oddball connection already flagged in the archive; expansion should remember the surprising discovery and make it vivid." : "Oddball finding placeholder: during prose expansion, add at least one surprising non-obvious discovery that proves the connection has real voltage.",
      practicalIntegration: `Practical integration seed: choose one embodied practice, one source passage, and one lived observation that lets ${left.name} and ${right.name} become useful instead of merely impressive.`,
      sourceSeeds,
      evidenceBlocks: [
        { layer: "canonical_outline", text: `Connection #${String(number).padStart(2, "0")}: ${pairLabel} - ${title}. ${notes || "Standard cross-field connection."}` },
        { layer: "traditional_tcm", text: `TCM spine: ${left.meridian} meets ${right.meridian}. The 5-Elements threading will be expanded in the long-form section.` },
        { layer: "spiritual_tradition", text: `Trinity path: ${trinityNames.join(" + ")}. Ray resonance: ${rays.join(" + ")}.` },
        { layer: "scientific_evidence", text: `Science/source layer is seeded from the archive and must be source-checked before being treated as factual expansion.` },
        { layer: "speculative_bridge", text: `Bridge thesis: ${left.name} and ${right.name} are two windows into one field; this section tests that unity through history, science, sacred tradition, and practice.` },
        { layer: "source_to_verify", text: `Expansion source seeds: ${sourceSeeds.join(", ")}.` },
        { layer: "personal_reflection", text: `Reflection: where do ${left.name} and ${right.name} already touch in your lived body, study, practice, or attention?` }
      ]
    };
  });

  return {
    name: "Svobodäverse 144 Heart-Field Atlas",
    subtitle: "Everything Goes With Everything",
    shortName: "The 144 Heart-Field",
    principle: "Build the Breath, not the Universe.",
    status: "Interactive atlas shell - v1 seed build",
    categories,
    selfPortraits,
    connections,
    sections: [...selfPortraits, ...connections],
    trinityDescriptions,
    visualResonance: {
      title: "Heart-Field North Star",
      subtitle: "White-fire center, full-spectrum relation, breath-lit order.",
      fieldStatement: "The 144 Heart-Field now carries the Svobodaverse north star as its own living mandala language: a pearl-white source at center, rose-gold warmth through the heart, cyan-violet depth through the field, and every category color held in spectral balance. Radiance is not decoration here; it is how the atlas tells the body that this map is meant to be entered slowly, read clearly, and felt without losing structure.",
      vibrancyStandard: {
        name: "Cinnabar Vibrancy Standard",
        referenceColors: ["#b91c1c", "#ef4444", "#4a0505", "#fffdf4"],
        law: "High chroma is held by a deep shadow anchor and a narrow white-fire highlight. Vibrancy is saturation, contrast, and color depth working together, not brightness alone."
      },
      principles: [
        { name: "White-Fire Center", text: "Every major Heart-Field view should imply a clear pearl-white origin point: source before color, breath before concept." },
        { name: "Spectral Relationship", text: "Rose, gold, cyan, violet, green, blue, and pearl should meet in balance, so no single hue becomes the whole field." },
        { name: "Ordered Radiance", text: "Dense meaning is welcome when it is held by wheels, grids, gates, rings, labels, and stable visual hierarchy." },
        { name: "Living Instrument", text: "The 144 matrix should feel like a mandala instrument: luminous, clickable, organized, and ready for slow self-study." }
      ],
      triLens: [
        { id: "power", name: "Blue / Power", color: "#2563eb", question: "What does this build?", text: "Structure, capacity, force, protection, discipline, and the practical architecture that lets the field stand." },
        { id: "wisdom", name: "Gold / Wisdom", color: "#facc15", question: "What does this reveal?", text: "Pattern, truth, meaning, coherence, source memory, and the insight that neither side shows alone." },
        { id: "love", name: "Pink / Love", color: "#ec4899", question: "What does this heal?", text: "Wholeness, tenderness, reunion, repair, devotion, and the suffering this connection is able to soften." }
      ]
    },
    stats: {
      matrixCells: 144,
      categories: 12,
      selfPortraits: 12,
      crossConnections: 66,
      uniqueSections: 78
    }
  };
})();
