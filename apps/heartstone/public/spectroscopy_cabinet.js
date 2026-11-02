(function () {
  const sourceNote = {
    name: "RRUFF Project",
    url: "https://rruff.info/zipped_data_files/",
    evidenceLayer: "source_to_verify",
    status: "pilot_reference_sketch",
    note: "Generated local Raman sketches from compact reference peak positions for interface testing. Exact RRUFF sample extraction, sample IDs, excitation metadata, and reuse terms remain a future source-verification pass."
  };

  const entry = (id, method, range, peaks, note) => ({
    mineralId: id,
    method,
    range,
    peaks,
    source: sourceNote,
    note
  });

  window.LAPIDIS_SPECTROSCOPY_PILOT = {
    label: "Spectroscopy Cabinet V1 pilot",
    boundary: "Educational generated Raman sketches. Source-to-verify. Not an imported measured spectrum image.",
    source: sourceNote,
    entries: {
      quartz: entry("quartz", "Raman", [100, 1300], [
        [128, 22, "lattice"], [207, 18, "lattice"], [265, 16, "minor"], [355, 14, "minor"], [464, 100, "main quartz band"], [696, 12, "minor"], [807, 10, "minor"], [1085, 8, "weak"]
      ], "Quartz pilot anchor: strong silica-framework reference band near 464 cm-1."),
      diamond: entry("diamond", "Raman", [900, 1700], [
        [1332, 100, "diamond line"]
      ], "Diamond pilot anchor: simple high-clarity carbon reference line near 1332 cm-1."),
      calcite: entry("calcite", "Raman", [100, 1300], [
        [155, 25, "lattice"], [281, 44, "lattice"], [711, 35, "carbonate"], [1085, 100, "main carbonate band"]
      ], "Calcite pilot anchor: carbonate field centered by the strong near-1085 cm-1 band."),
      fluorite: entry("fluorite", "Raman", [100, 800], [
        [321, 100, "fluorite line"], [515, 8, "weak"]
      ], "Fluorite pilot anchor: cubic halide simplicity with a dominant band near 321 cm-1."),
      hematite: entry("hematite", "Raman", [150, 1400], [
        [225, 62, "iron oxide"], [247, 46, "iron oxide"], [293, 55, "iron oxide"], [412, 38, "iron oxide"], [500, 28, "minor"], [613, 100, "strong"], [1320, 22, "broad"]
      ], "Hematite pilot anchor: iron-oxide clustering for a denser, more textured spectral signature."),
      pyrite: entry("pyrite", "Raman", [200, 700], [
        [343, 100, "sulfide"], [379, 72, "sulfide"], [430, 18, "minor"]
      ], "Pyrite pilot anchor: compact iron-sulfide peaks for the golden cubic field."),
      malachite: entry("malachite", "Raman", [100, 1600], [
        [149, 25, "lattice"], [220, 20, "minor"], [350, 38, "copper carbonate"], [432, 46, "copper carbonate"], [532, 26, "minor"], [718, 36, "carbonate"], [1097, 100, "main carbonate band"], [1495, 24, "OH/bend region"]
      ], "Malachite pilot anchor: copper-carbonate complexity for green Wood-field study."),
      azurite: entry("azurite", "Raman", [100, 1600], [
        [248, 18, "lattice"], [400, 40, "copper carbonate"], [548, 24, "minor"], [765, 42, "carbonate"], [837, 22, "minor"], [1095, 100, "main carbonate band"], [1430, 26, "carbonate region"]
      ], "Azurite pilot anchor: blue copper-carbonate signature beside malachite for comparison."),
      turquoise: entry("turquoise", "Raman", [100, 1300], [
        [213, 24, "lattice"], [420, 34, "phosphate"], [540, 20, "minor"], [646, 22, "minor"], [1040, 100, "phosphate band"], [1160, 35, "phosphate shoulder"]
      ], "Turquoise pilot anchor: phosphate-region emphasis for Arizona and voice-field study."),
      chrysocolla: entry("chrysocolla", "Raman", [100, 1300], [
        [230, 18, "broad"], [420, 28, "silicate"], [670, 30, "silicate"], [950, 100, "broad silicate band"], [1090, 42, "shoulder"]
      ], "Chrysocolla pilot anchor: broad copper-silicate sketch, kept especially cautious because chrysocolla can be poorly crystalline."),
      vanadinite: entry("vanadinite", "Raman", [100, 1200], [
        [150, 22, "lattice"], [325, 36, "vanadate"], [378, 25, "minor"], [825, 100, "vanadate band"], [860, 52, "vanadate shoulder"]
      ], "Vanadinite pilot anchor: vanadate pattern for the red-orange Arizona desert resonance trail."),
      wulfenite: entry("wulfenite", "Raman", [100, 1200], [
        [160, 16, "lattice"], [323, 40, "molybdate"], [354, 24, "minor"], [768, 34, "molybdate"], [871, 100, "molybdate band"]
      ], "Wulfenite pilot anchor: molybdate field sketch for Arizona lead-molybdenum study.")
    }
  };
})();
