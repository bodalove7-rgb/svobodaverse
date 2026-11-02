(function (root, factory) {
  const registry = factory();
  if (typeof module === "object" && module.exports) module.exports = registry;
  root.SVOBODAVERSE_ASTRONOMY_REFERENCE = registry;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const reviewedOn = "2026-10-24";
  const sources = [
    ["nasa-sun", "Sun facts", "NASA", "https://science.nasa.gov/sun/facts/"],
    ["nasa-planets", "About the planets", "NASA", "https://science.nasa.gov/solar-system/planets/"],
    ["nasa-kuiper", "Kuiper Belt facts", "NASA", "https://science.nasa.gov/solar-system/kuiper-belt/facts/"],
    ["nasa-m31", "Messier 31: Andromeda", "NASA / Hubble", "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/"],
    ["nasa-m42", "Messier 42: Orion Nebula", "NASA / Hubble", "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-42/"],
    ["iau-constellations", "The constellations", "International Astronomical Union", "https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx"],
    ["jpl-horizons", "Horizons ephemeris system", "NASA / JPL Solar System Dynamics", "https://ssd.jpl.nasa.gov/horizons/"],
    ["esa-gaia", "Gaia DR3 astrometry and reference epoch", "European Space Agency", "https://www.cosmos.esa.int/web/gaia/dr3"],
    ["jpl-de440", "DE440 and DE441 planetary and lunar ephemerides", "NASA / JPL", "https://ssd.jpl.nasa.gov/doc/de440_de441.html"],
    ["wwt-imagery", "Changing sky and Solar System imagery", "WorldWide Telescope", "https://docs.worldwidetelescope.org/webgl-reference/latest/tutorial/change-bg/"],
    ["ras-at2021lwx", "AT2021lwx research highlight, 11 May 2023", "Royal Astronomical Society", "https://ras.ac.uk/news-and-press/research-highlights/astronomers-reveal-largest-cosmic-explosion-ever-seen"],
  ].map(([id, title, organization, url]) => Object.freeze({ id, title, organization, url, reviewedOn }));

  const cards = [
    {
      id: "sun", title: "The Sun: our nearby star", kind: "Scientific reference",
      overview: "The Sun is a star: a self-gravitating sphere of hot plasma whose energy is supplied by nuclear fusion in its core. Its visible surface, atmosphere and magnetic activity offer different ways to study the same object.",
      study: "Compare the photosphere and corona. Ask which wavelength an image records before interpreting its color. Physics bridge: fusion, radiation, magnetic fields and plasma.",
      boundary: "A magnetic-field illustration and a telescope observation are different evidence products. Neither is a live solar forecast unless its observing time and source are shown.",
      sourceIds: ["nasa-sun"],
    },
    {
      id: "planets", title: "Eight planets, many kinds of worlds", kind: "Scientific reference",
      overview: "The eight planets are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. The inner four are terrestrial worlds; Jupiter and Saturn are gas giants, while Uranus and Neptune are ice giants.",
      study: "Compare composition, atmosphere, surface or cloud layers, rotation and orbital motion. Planetary geology connects this room to Earth science and LAPIDIS.",
      boundary: "A diagram that enlarges planet sizes to keep them visible must say that sizes and distances use different scales. Dwarf planets remain a separate object class.",
      sourceIds: ["nasa-planets"],
    },
    {
      id: "kuiper-belt", title: "The Kuiper Belt beyond Neptune", kind: "Scientific reference",
      overview: "The main Kuiper Belt is a broad population of icy bodies beyond Neptune, extending approximately from 30 to 50 astronomical units from the Sun. Pluto belongs to this wider outer-Solar-System setting.",
      study: "Compare the asteroid belt, Kuiper Belt and more distant Oort Cloud concept. Ask how orbital families and observed objects differ from a decorative ring of particles.",
      boundary: "A rendered belt represents a population. It should not imply that every displayed particle is a catalogued body with a measured orbit.",
      sourceIds: ["nasa-kuiper"],
    },
    {
      id: "m31", title: "M31: the Andromeda Galaxy", kind: "Scientific reference",
      overview: "Andromeda is a nearby large spiral galaxy, also catalogued as Messier 31. Images reveal its stellar populations and structure; a catalogue identity lets different surveys refer to the same target.",
      study: "Open the Hubble reference and compare the nucleus, disk and resolved stellar fields. Physics bridge: light, distance measurement, stellar populations and gravity.",
      boundary: "A sky image shows projected light. An orbitable galaxy model introduces inferred depth and structure; those model choices must remain visible.",
      sourceIds: ["nasa-m31"],
    },
    {
      id: "m42", title: "M42: the Orion Nebula", kind: "Scientific reference",
      overview: "The Orion Nebula, Messier 42, is a nearby stellar nursery. Its glowing gas, dust and young stars make it a useful introduction to how stars form and how radiation changes their surroundings.",
      study: "Compare a telescope image with its caption and instrument information. Physics bridge: emission spectra, ionization, scattering and star formation.",
      boundary: "Processed astronomical colors communicate selected wavelength bands. A three-dimensional fly-through is a reconstruction rather than a direct photograph of every depth.",
      sourceIds: ["nasa-m42"],
    },
    {
      id: "constellations", title: "The 88 constellations: regions of sky", kind: "Scientific and historical reference",
      overview: "The IAU recognizes 88 constellations covering the sky. In modern astronomy a constellation is a bounded sky region; the familiar connecting lines are illustrative patterns rather than physical links between stars.",
      study: "Compare official boundaries with a stick figure and with a named cultural sky tradition. Keep each tradition attributed rather than treating one pattern as universal.",
      boundary: "Stars that appear close together can lie at very different distances. A constellation drawing does not establish a physical star cluster.",
      sourceIds: ["iau-constellations"],
    },
    {
      id: "ephemerides", title: "Positions need a date, observer and reference frame", kind: "Data method",
      overview: "JPL Horizons computes ephemerides for Solar System objects. A displayed position only becomes meaningful when the time, observing location or center, coordinate frame and chosen corrections are specified.",
      study: "Compare a geocentric sky position with a local horizon view and a Sun-centered orbit view. Physics bridge: reference frames, orbital mechanics and measurement uncertainty.",
      boundary: "This reference cabinet does not calculate current positions. A future local engine must be checked against an agreed reference over its supported date range.",
      sourceIds: ["jpl-horizons", "jpl-de440"],
    },
    {
      id: "century-window", title: "A century is a viewing window, not one sky cycle", kind: "Planned instrument / scientific boundary",
      overview: "A 100-year journey is a useful proposed study window. Different bodies have different motions; it must not be implemented as one repeating 100-year animation. Planetary calculations and star-catalogue motions require different data methods.",
      study: "Choose the supported interval, keep simulation time separate from the real clock, and label playback speed explicitly. Treat the proposed century length as a design choice, not a law of nature.",
      boundary: "Orbital predictions do not predict the dates of arbitrary stellar explosions, flares or other future discoveries. No time-travel instrument is active in this content update.",
      sourceIds: ["jpl-horizons", "jpl-de440", "esa-gaia"],
    },
    {
      id: "sky-imagery", title: "A telescope image and a 3D model answer different questions", kind: "Data method / planned instrument",
      overview: "WorldWide Telescope offers sky imagery and different viewing modes. Progressive imagery can support detailed exploration without downloading an entire high-resolution sky at startup.",
      study: "For each image preserve its source page, credit, rights, instrument, wavelength, observation date where known, and processing description. Distinguish observation, artist impression and scientific reconstruction.",
      boundary: "The Observatory currently links to image-bearing references. It does not embed a new sky engine, import a full survey or claim offline access to remote imagery.",
      sourceIds: ["wwt-imagery", "nasa-m31", "nasa-m42"],
    },
    {
      id: "at2021lwx", title: "Discovery notebook: AT2021lwx", kind: "Dated research highlight: 11 May 2023",
      overview: "The Royal Astronomical Society reported the exceptionally energetic transient AT2021lwx in May 2023. The article discusses observations and a proposed explanation involving accretion onto a supermassive black hole.",
      study: "Read the linked research article, distinguish observations from the proposed mechanism, and follow its paper link for methods. Physics bridge: accretion, luminosity and energy over time.",
      boundary: "The lead illustration is an artist impression credited to John A. Paice, not an observation of the event. The historical headline is not a checked claim about the largest event known today.",
      sourceIds: ["ras-at2021lwx"],
    },
  ].map((card) => Object.freeze({ ...card, sourceIds: Object.freeze(card.sourceIds) }));

  return Object.freeze({
    version: "0.1.0", reviewedOn, status: "sourced_reference_cabinet_only",
    sources: Object.freeze(sources), cards: Object.freeze(cards),
    sourceById: Object.freeze(Object.fromEntries(sources.map((source) => [source.id, source]))),
  });
});
