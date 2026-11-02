(function (root, factory) {
  const registry = factory();
  if (typeof module === "object" && module.exports) module.exports = registry;
  root.SVOBODAVERSE_BRIGHTFIELD_RESONANCE = registry;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const visualLaws = Object.freeze([
    ["internal-illumination", "Radiant Internal Illumination", "Light reads as arising through the chamber rather than being pasted onto it."],
    ["sacred-hue-gradient", "Sacred Hue Gradient", "Each active hue travels through several related stops instead of becoming a flat swatch."],
    ["white-fire-core", "White-Fire Core", "One narrow pearl-white center establishes focus before color expands."],
    ["dark-cosmic-field", "Dark Cosmic Field", "Deep indigo and near-black provide a quiet field in which light and information remain legible."],
    ["sacred-geometry", "Sacred Geometry as Structure", "The twelvefold arrangement carries real study order, proportion, and relationship."],
    ["felt-resonance", "Felt-Resonance Final Test", "Technical completion is not the final seal; Boda's calm felt-YES remains the visual acceptance gate."],
  ].map(([id, title, interfaceTranslation], index) => Object.freeze({ id, title, interfaceTranslation, displayOrder: index + 1 })));

  const studyFields = Object.freeze([
    ["vibration-motion", "Vibration & Motion", "How repeating motion begins and travels."],
    ["frequency-pitch", "Frequency & Pitch", "Cycles per second and the pitch relationships we perceive."],
    ["amplitude-loudness", "Amplitude & Loudness", "Signal magnitude, sound level, and safe listening boundaries."],
    ["waveforms-timbre", "Waveforms & Timbre", "Why tones with the same pitch can carry different character."],
    ["harmonics-overtones", "Harmonics & Overtones", "Whole-number relationships and the partials that color a sound."],
    ["standing-waves", "Resonance & Standing Waves", "Natural frequencies, nodes, antinodes, and sympathetic response."],
    ["interference-beats", "Interference & Beat Frequencies", "What happens when waves reinforce, cancel, or pulse together."],
    ["architectural-acoustics", "Architectural Acoustics", "Reflection, absorption, diffusion, reverberation, and room form."],
    ["hearing-psychoacoustics", "Hearing & Psychoacoustics", "How bodies and brains receive and interpret sound."],
    ["instruments-materials", "Instruments, Materials & Wind Chimes", "How shape and material influence musical vibration."],
    ["recording-visualization", "Recording & Visualization", "Waveforms, spectra, spectrograms, microphones, and measurement."],
    ["safety-history-frontiers", "Safety, History & Frontiers", "Hearing care, acoustic history, open research, and emerging tools."],
  ].map(([id, title, summary], index) => Object.freeze({ id, title, summary, displayOrder: index + 1, status: "foundation_readable" })));

  const interactionArc = Object.freeze([
    ["enter", "Enter", "Meet one quiet focal tone or question."],
    ["listen", "Listen", "Notice before changing a parameter."],
    ["expand", "Expand", "Open harmonics, geometry, or a related study field."],
    ["reflect", "Reflect", "Name what changed and distinguish measurement from felt response."],
    ["return", "Return", "Come back to the single center and stop all sound."],
  ].map(([id, title, summary], index) => Object.freeze({ id, title, summary, displayOrder: index + 1 })));

  const futureInstruments = Object.freeze([
    Object.freeze({ id: "tone-resonance-lab", title: "Tone & Resonance Lab", status: "v0.2a_active_local", summary: "A bounded local tone, harmonic, octave, waveform, interval, chord, beat, visualization, and export instrument with explicit hearing-safety limits." }),
    Object.freeze({ id: "wind-chime-studio", title: "Wind-Chime Studio", status: "parked_not_active", summary: "A material-aware chime explorer with single-tone comparison, grouped tunings, and local export planning." }),
  ]);

  return Object.freeze({
    version: "0.2.0",
    canonicalName: "Brightfield Resonance Chamber",
    status: "visual_foundation_with_tone_resonance_lab_v0.2a",
    subtitle: "Sound, vibration, acoustics, harmonics, and felt response held in a luminous, measurable field.",
    modelRole: "Reference implementation for later Brightfield classroom upgrades; content remains chamber-specific.",
    visualLaws,
    studyFields,
    interactionArc,
    futureInstruments,
    actionBoundary: "The chamber and Tone Lab are local and deterministic. Audio begins only after explicit review and action; project files stay local unless Boda chooses a save location. No AI, microphone, account, API, upload, cloud runtime, or external sound file is used.",
    knowledgeBoundary: "Acoustic measurement, hearing science, historical record, musical practice, tradition, personal reflection, and speculation remain visibly distinct.",
    safetyBoundary: "Future sound tools must begin muted, provide Stop All, limit output, warn before startling levels, avoid claims of treatment or diagnosis, and never infer health from a listening response.",
    governingDocuments: Object.freeze([
      "Brightfield Canon",
      "First Breath Brightfield World-Gates — The First Eight",
      "Dreamer 96 Brightfield World-Gates — The First Eight",
    ]),
  });
});
