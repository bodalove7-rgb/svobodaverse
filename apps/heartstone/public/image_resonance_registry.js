(function () {
  "use strict";

  window.IMAGE_RESONANCE_REGISTRY = {
    version: "0.1",
    lastReviewedDate: "2026-07-01",
    boundary: "Metadata-first visual memory registry. External-only references are not rendered unless importedToApp is true.",
    allowedAssetStatuses: [
      "external_reference",
      "app_asset",
      "canon_governing_reference",
      "candidate_artifact",
      "parked_reference"
    ],
    allowedCanonStatuses: [
      "canon",
      "treat_as_canon",
      "candidate",
      "review_only",
      "parked"
    ],
    filters: [
      { id: "all", label: "All" },
      { id: "canon", label: "Canon / Governing" },
      { id: "candidate", label: "Candidate" },
      { id: "firstbreath", label: "First Breath" },
      { id: "northstar", label: "North Star" },
      { id: "seal", label: "Seal / Celebration" }
    ],
    records: [
      {
        id: "ray-day-perfected-preview",
        title: "14 Ray Day Cards: Perfected Preview",
        fileName: "#_14_RAY_DAY_CARDS_PREVIEW_PERFECTED.html",
        sourcePath: "C:/Users/Boda's Book/OneDrive/SVOBODAVERSE_MAIN/BODALANTERN_BOOK/PAGES_CANON_TREAT_AS_CANON/14_RAY_DAY_CARDS_PERFECTED_BUILD/#_14_RAY_DAY_CARDS_PREVIEW_PERFECTED.html",
        assetStatus: "canon_governing_reference",
        canonStatus: "treat_as_canon",
        relatedRealm: "firstbreath",
        visualRole: "Ray Day visual and build-truth reference",
        resonanceNotes: "Current Ray Day visual grammar reference for First Breath: quiet glow, precise field color, card-centered ritual presence, and no heavy app machinery.",
        sourceHash: "",
        fileSize: "",
        importedToApp: false,
        lastReviewedDate: "2026-07-01",
        tags: ["Ray Day", "First Breath", "Canon", "Reference"]
      },
      {
        id: "ray-day-celebration-preview",
        title: "14 Ray Day Cards: Celebration Preview",
        fileName: "#_14_RAY_DAY_CARDS_CELEBRATION_PREVIEW.html",
        sourcePath: "C:/Users/Boda's Book/OneDrive/SVOBODAVERSE_MAIN/BODALANTERN_BOOK/PAGES_CANON_TREAT_AS_CANON/14_RAY_DAY_CARDS_PERFECTED_BUILD/#_14_RAY_DAY_CARDS_CELEBRATION_PREVIEW.html",
        assetStatus: "canon_governing_reference",
        canonStatus: "treat_as_canon",
        relatedRealm: "firstbreath",
        visualRole: "Celebration Mode visual reference",
        resonanceNotes: "Celebration Mode reference for glow, fleck, twinkle, and SealScreen atmosphere. This registry stores the memory without embedding the source artifact.",
        sourceHash: "",
        fileSize: "",
        importedToApp: false,
        lastReviewedDate: "2026-07-01",
        tags: ["Ray Day", "Celebration", "Seal", "First Breath", "Canon"]
      },
      {
        id: "north-star-visual-reservoir",
        title: "Visual References Reservoir",
        fileName: "visual_references",
        sourcePath: "C:/Users/Boda's Book/Documents/Svobodaverse_Git/HeartStoneAtlas/visual_references",
        assetStatus: "external_reference",
        canonStatus: "review_only",
        relatedRealm: "northstar",
        visualRole: "External visual memory reservoir",
        resonanceNotes: "Large visual reference collection for color, radiance, layout, and felt navigation. V0.1 registers the reservoir as memory only and does not bulk-import images.",
        sourceHash: "",
        fileSize: "external reservoir; size varies as Boda curates it",
        importedToApp: false,
        lastReviewedDate: "2026-07-01",
        tags: ["North Star", "Reference", "Visual Memory"]
      },
      {
        id: "svonexus-sealscreen-celebration-trial-mp4",
        title: "SvoNexus SealScreen Celebration Trial MP4",
        fileName: "SvoNexus_SealScreen_Celebration_Trial.mp4",
        sourcePath: "C:/Users/Boda's Book/Downloads/SVOMANUS/SvoNexus_SealScreen_Celebration_Trial.mp4",
        assetStatus: "candidate_artifact",
        canonStatus: "candidate",
        relatedRealm: "seal",
        visualRole: "Candidate SealScreen / Threefold Flame / Celebration Mode motion reference",
        resonanceNotes: "Candidate SvoNexus artifact. Registered as metadata only; not embedded or looped on Home screen in V0.1 because the source MP4 is around 7.36 MB and needs later optimization before live app use.",
        sourceHash: "",
        fileSize: "7.36 MB",
        importedToApp: false,
        lastReviewedDate: "2026-07-01",
        tags: ["SvoNexus", "Threefold Flame", "Seal", "Candidate", "Motion"]
      },
      {
        id: "svonexus-concept-splash-webp",
        title: "SvoNexus Concept Splash Snapshot",
        fileName: "Svonexus_new concept_app layour_snapB_splash.webp",
        sourcePath: "C:/Users/Boda's Book/Downloads/SVOMANUS/Svonexus_new concept_app layour_snapB_splash.webp",
        assetStatus: "candidate_artifact",
        canonStatus: "candidate",
        relatedRealm: "northstar",
        visualRole: "Candidate app splash / Threefold Flame visual reference",
        resonanceNotes: "Lightweight SvoNexus Trial 02 concept image. Registered as metadata only in V0.1 until TriBodas explicitly approves a curated app asset import.",
        sourceHash: "",
        fileSize: "0.84 MB",
        importedToApp: false,
        lastReviewedDate: "2026-07-01",
        tags: ["SvoNexus", "North Star", "Threefold Flame", "Candidate", "Splash"]
      }
    ],
    chakraDoorway: {
      id: "chakra-room-doorway",
      title: "Chakra Room",
      status: "source_map_active",
      description: "Seven-gate source-map chamber for future source-labeled chakra study.",
      boundaryNotes: [
        "Chakra correspondences are not active treatment guidance.",
        "Existing oil chakra fields remain correspondence_pending until a dedicated source/safety packet is approved.",
        "HeartStone Body Chakra Overlay V0.1 remains parked until the Chakra Room source map is stable."
      ],
      futureSchema: [
        "id",
        "number",
        "commonName",
        "sanskritName",
        "meaning",
        "bodyZoneSymbolic",
        "colorTradition",
        "elementTradition",
        "soundOrSeedSyllable",
        "sourceBlocks",
        "boundaryNote"
      ]
    }
  };
})();
