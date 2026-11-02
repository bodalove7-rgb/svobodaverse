(function (root, factory) {
  const registry = factory();
  if (typeof module === "object" && module.exports) module.exports = registry;
  root.SVOBODAVERSE_RESONANCE_AUDIO_REGISTRY = registry;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const noteNames = Object.freeze(["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]);
  const notes = Object.freeze(Array.from({ length: 108 }, (_, index) => {
    const midi = index + 12;
    const octave = Math.floor(midi / 12) - 1;
    const name = `${noteNames[midi % 12]}${octave}`;
    return Object.freeze({ name, midi, octave, frequency: Number((440 * (2 ** ((midi - 69) / 12))).toFixed(4)) });
  }));

  const intervals = Object.freeze([
    ["unison", "Unison", 0], ["minor-second", "Minor second", 1], ["major-second", "Major second", 2],
    ["minor-third", "Minor third", 3], ["major-third", "Major third", 4], ["perfect-fourth", "Perfect fourth", 5],
    ["tritone", "Tritone", 6], ["perfect-fifth", "Perfect fifth", 7], ["minor-sixth", "Minor sixth", 8],
    ["major-sixth", "Major sixth", 9], ["minor-seventh", "Minor seventh", 10], ["major-seventh", "Major seventh", 11],
    ["octave", "Octave", 12],
  ].map(([id, name, semitones]) => Object.freeze({ id, name, semitones, ratio: 2 ** (semitones / 12) })));

  const chords = Object.freeze([
    ["major", "Major triad", [0, 4, 7]],
    ["minor", "Minor triad", [0, 3, 7]],
    ["suspended", "Suspended fourth", [0, 5, 7]],
    ["fifth", "Open fifth", [0, 7, 12]],
  ].map(([id, name, semitones]) => Object.freeze({ id, name, semitones: Object.freeze(semitones) })));

  const presets = Object.freeze([
    Object.freeze({ id: "center", name: "White-Fire Center", note: "A4", waveform: "sine", mode: "single", duration: 2, interval: "perfect-fifth", chord: "major", beatOffset: 4, cents: 0 }),
    Object.freeze({ id: "octave", name: "Open Octave", note: "C4", waveform: "triangle", mode: "interval", duration: 4, interval: "octave", chord: "major", beatOffset: 4, cents: 0 }),
    Object.freeze({ id: "fifth", name: "Resonant Fifth", note: "D4", waveform: "sine", mode: "interval", duration: 4, interval: "perfect-fifth", chord: "major", beatOffset: 4, cents: 0 }),
    Object.freeze({ id: "beats", name: "Four-Hertz Comparison", note: "A3", waveform: "sine", mode: "beats", duration: 4, interval: "perfect-fifth", chord: "major", beatOffset: 4, cents: 0 }),
  ]);

  return Object.freeze({
    version: "0.2.0",
    ownerId: "brightfield-resonance-tone-lab",
    canonicalName: "Tone & Resonance Lab",
    status: "v0.2a_local_synthesis",
    config: Object.freeze({
      defaultMuted: true,
      defaultMasterGain: 0.12,
      maximumMasterGain: 0.35,
      maximumDurationSeconds: 8,
      minimumDurationSeconds: 0.5,
      defaultContinuousRepeat: false,
      maximumContinuousSeconds: 600,
      continuousRepeatGapMilliseconds: 250,
      directFrequencyMinimum: 20,
      directFrequencyMaximum: 12000,
      standardNoteRange: "C0-B8",
      maximumHarmonics: 12,
      maximumActiveCompositions: 1,
      sampleRate: 44100,
      externalAudioRequests: false,
      microphoneRequests: false,
    }),
    notes,
    noteByName: Object.freeze(Object.fromEntries(notes.map((note) => [note.name, note]))),
    intervals,
    intervalById: Object.freeze(Object.fromEntries(intervals.map((interval) => [interval.id, interval]))),
    chords,
    chordById: Object.freeze(Object.fromEntries(chords.map((chord) => [chord.id, chord]))),
    waveforms: Object.freeze(["sine", "triangle", "square", "sawtooth"]),
    modes: Object.freeze(["single", "interval", "chord", "beats"]),
    presets,
    boundaries: Object.freeze({
      hearing: "Begin with device volume low. This instrument cannot measure sound pressure level or guarantee a safe listening level.",
      evidence: "Oscilloscope and spectrum views analyze this app's synthesized signal. The Brightfield Orb is an interpretive visual response, not a medical or acoustic measurement.",
      action: "Everything is generated locally after an explicit action. No microphone, AI, account, API, upload, or external sound file is used.",
      health: "Educational sound exploration only. It does not diagnose, treat, heal, or infer a health state from listening responses.",
    }),
  });
});
