"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import {
  CosmicGlobe,
  type CosmicGlobeCameraPreset,
} from "@/app/components/CosmicGlobe";
import { FamilyLocationPanel } from "@/app/components/FamilyLocationPanel";
import { FamilyBoard } from "@/app/components/FamilyBoard";
import { HearthCards } from "@/app/components/HearthCards";
import { FamilyPlans } from "@/app/components/FamilyPlans";
import { FamilyRooms } from "@/app/components/FamilyRooms";
import { FamilySkyPanel } from "@/app/components/FamilySkyPanel";
import { GlobalGuide } from "@/app/components/GlobalGuide";
import { GroundMap, type GroundMapPreset } from "@/app/components/GroundMap";
import { PersistentClock } from "@/app/components/PersistentClock";
import type {
  GlobeMode,
  GuideContext,
  GuideProposal,
} from "@/app/lib/ai/types";
import { applyReviewedGuideProposal } from "@/app/lib/ai/guide-proposal-state.mjs";
import {
  familyLocations,
  type FamilyLocation,
} from "@/app/lib/family-locations";

type Gate = {
  number: string;
  title: string;
  short: string;
  symbol: string;
  color: string;
  description: string;
  highlights: Array<{ eyebrow: string; title: string; detail: string }>;
};

const gates: Gate[] = [
  {
    number: "01", title: "Family Board", short: "Messages", symbol: "✦", color: "#20df8e",
    description: "The living family whiteboard: important messages stay visible, readable, and easy to return to.",
    highlights: [
      { eyebrow: "PINNED", title: "Forest weekend planning", detail: "Three replies · updated today" },
      { eyebrow: "FROM MOM", title: "Dinner on Sunday?", detail: "Everyone can answer in one place" },
      { eyebrow: "FAMILY NOTE", title: "Uncle's recovery check-in", detail: "Private care thread · sample data" },
    ],
  },
  {
    number: "02", title: "Calendar & Plans", short: "Gatherings", symbol: "▣", color: "#e8cf36",
    description: "A calm shared view of visits, appointments, birthdays, and plans—with review before anything is saved.",
    highlights: [
      { eyebrow: "SATURDAY", title: "Quartz field day", detail: "8:00 AM · sample gathering" },
      { eyebrow: "NEXT WEEK", title: "Family supper", detail: "Suggested time · not yet confirmed" },
      { eyebrow: "CALENDARS", title: "Google + Outlook staged", detail: "No real events changed" },
    ],
  },
  {
    number: "03", title: "Family Rooms", short: "Our people", symbol: "⌂", color: "#ff884f",
    description: "Four personal rooms for interests, shared details, and conversations—with privacy visible by default.",
    highlights: [
      { eyebrow: "BODA", title: "Field notes & making", detail: "Geology · gemology · Svobodaverse" },
      { eyebrow: "MOM", title: "Books & care", detail: "Reading · nursing knowledge" },
      { eyebrow: "BROTHER + UNCLE", title: "Music meets the forest", detail: "Guitar · mindfulness · entomology" },
    ],
  },
  {
    number: "04", title: "Photo Hive", short: "Images", symbol: "▧", color: "#ff5b79",
    description: "A family-controlled image board for trips, discoveries, and creations—never public without deliberate sharing.",
    highlights: [
      { eyebrow: "NEW ALBUM", title: "Crystal country", detail: "Prototype collection" },
      { eyebrow: "LOCAL CREATION", title: "Guardian tiger study", detail: "Image-generator bridge planned" },
      { eyebrow: "PRIVACY", title: "Family only", detail: "Audience is always visible" },
    ],
  },
  {
    number: "05", title: "Search & Archive", short: "Find anything", symbol: "⌕", color: "#fa4bbc",
    description: "Search messages, plans, people, and discoveries by ordinary words instead of scrolling through old texts.",
    highlights: [
      { eyebrow: "TRY A SEARCH", title: "car · book · quartz", detail: "Results show where and when it appeared" },
      { eyebrow: "ARCHIVE", title: "Knowledge stays findable", detail: "Weekly features are preserved" },
      { eyebrow: "CONTROL", title: "Search respects privacy", detail: "Private rooms do not leak into family results" },
    ],
  },
  {
    number: "06", title: "Time & Weather", short: "Family sky", symbol: "☼", color: "#c35dff",
    description: "Four family regions, live Arizona time, weather, Cosmic Earth, the Ground Map, and the shared sky.",
    highlights: [
      { eyebrow: "TWO SURFACES", title: "Cosmic Earth + Ground Map", detail: "Calculated sky and detailed geography" },
      { eyebrow: "FAMILY SKY", title: "The sky above every hearth", detail: "Astronomy foundation active" },
      { eyebrow: "WEATHER", title: "Regional context", detail: "Exact homes stay outside prompts" },
    ],
  },
  {
    number: "07", title: "Books & Stories", short: "Reading room", symbol: "▤", color: "#846cff",
    description: "A warm reading room for recommendations, family conversation, and a shared book of the week.",
    highlights: [
      { eyebrow: "BOOK OF THE WEEK", title: "The Hidden Life of Trees", detail: "A family reading invitation" },
      { eyebrow: "MOM'S SHELF", title: "Three new possibilities", detail: "Recommendations remain editable" },
      { eyebrow: "BOOK CLUB", title: "Read together, slowly", detail: "Notes without pressure" },
    ],
  },
  {
    number: "08", title: "Music & Harmony", short: "Listen & share", symbol: "♫", color: "#497eff",
    description: "Share songs, guitar practice, violin-led classical pieces, bluegrass, country, and what the music awakens.",
    highlights: [
      { eyebrow: "SHARE A SONG", title: "This week's listening path", detail: "Country · fiddle · family selection" },
      { eyebrow: "BROTHER'S CORNER", title: "Guitar notebook", detail: "Practice ideas and recordings" },
      { eyebrow: "HARMONY", title: "What did you notice?", detail: "A one-line reflection is enough" },
    ],
  },
  {
    number: "09", title: "Insects & Nature", short: "Field cabinet", symbol: "✺", color: "#21bfee",
    description: "An entomologist's field cabinet for beetles, butterflies, habitats, observations, and reliable sources.",
    highlights: [
      { eyebrow: "INSECT OF THE WEEK", title: "Arizona Hercules beetle", detail: "Dynastes grantii · field portrait" },
      { eyebrow: "FOREST NOTE", title: "Monsoon emergence watch", detail: "A family observation prompt" },
      { eyebrow: "SOURCE TRAIL", title: "Learn beyond the blurb", detail: "Every feature can link to its source" },
    ],
  },
  {
    number: "10", title: "Rocks & Discovery", short: "Field atlas", symbol: "◇", color: "#19d8cc",
    description: "A geology and gemology field atlas for minerals, rockhounding notes, localities, and discoveries.",
    highlights: [
      { eyebrow: "MINERAL OF THE WEEK", title: "Quartz: pressure made visible", detail: "Silicate · trigonal · Mohs 7" },
      { eyebrow: "FIELD LOG", title: "Forest vein notes", detail: "Prototype locality" },
      { eyebrow: "IMAGE RESONANCE", title: "Make a crystal study", detail: "Prompt coaching planned" },
    ],
  },
  {
    number: "11", title: "Health & Care", short: "Family body", symbol: "✚", color: "#29d675",
    description: "Educational anatomy, care notes, and questions for a clinician—never diagnosis or replacement for medical care.",
    highlights: [
      { eyebrow: "BODY EXPLORER", title: "Lumbar spine · L3", detail: "Educational anatomy view planned" },
      { eyebrow: "CARE NOTES", title: "Questions for the appointment", detail: "Organize; do not diagnose" },
      { eyebrow: "BOUNDARY", title: "Learning and preparation", detail: "Urgent needs go to emergency services" },
    ],
  },
  {
    number: "12", title: "Knowledge Share", short: "Weekly flight", symbol: "❋", color: "#8edb39",
    description: "One welcoming landing place for weekly books, insects, music, geology, and family discoveries.",
    highlights: [
      { eyebrow: "FOUR NEW THREADS", title: "This week's learning flight", detail: "Book · beetle · song · mineral" },
      { eyebrow: "FAMILY CONTRIBUTION", title: "Add something you discovered", detail: "A link, photo, note, or question" },
      { eyebrow: "ARCHIVE", title: "Nothing interesting is lost", detail: "Return by topic, person, or date" },
    ],
  },
];

export default function Home() {
  const [activeGate, setActiveGate] = useState(0);
  const [guideOpen, setGuideOpen] = useState(false);
  const [familyBoardOpen, setFamilyBoardOpen] = useState(false);
  const [familyPlansOpen, setFamilyPlansOpen] = useState(false);
  const [familyRoomsOpen, setFamilyRoomsOpen] = useState(false);
  const [skyOpen, setSkyOpen] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState<FamilyLocation["id"] | null>(null);
  const [globeMode, setGlobeMode] = useState<GlobeMode>("cosmic");
  const [cosmicPreset, setCosmicPreset] = useState<CosmicGlobeCameraPreset>("world");
  const [mapPreset, setMapPreset] = useState<GroundMapPreset>("world");
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [mobileGlobeOpen, setMobileGlobeOpen] = useState(false);
  const [localGuideTestMode, setLocalGuideTestMode] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  const current = gates[activeGate];
  const bridgeQuery = new URLSearchParams({
    from: "svobodex",
    hearth: current.number,
    room: current.title,
  }).toString();
  const firstBreathBridgeHref = `/first-breath/?${bridgeQuery}`;
  const heartStoneBridgeHref = `/?${bridgeQuery}#home`;
  const selectedMember = familyLocations.find((member) => member.id === selectedMemberId) ?? null;
  const matches = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return gates.filter((gate) =>
      [gate.title, gate.short, gate.description, ...gate.highlights.flatMap((item) => [item.title, item.detail])]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [query]);

  useEffect(() => {
    const handleShortcut = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    const hostname = window.location.hostname;
    const isLocal = hostname === "localhost" || hostname === "127.0.0.1";
    setLocalGuideTestMode(isLocal && new URLSearchParams(window.location.search).get("guideTest") === "1");
  }, []);

  function selectGate(index: number) {
    setActiveGate(index);
    setQuery("");
  }

  function selectFamilyMember(id: FamilyLocation["id"]) {
    if (selectedMemberId === id) {
      setSelectedMemberId(null);
      if (globeMode === "cosmic") setCosmicPreset("world");
      else setMapPreset("world");
      return;
    }

    setSelectedMemberId(id);
    if (globeMode === "cosmic") setCosmicPreset("selected");
    else setMapPreset("detail");
  }

  function resetWorld() {
    setSelectedMemberId(null);
    setCosmicPreset("world");
    setMapPreset("world");
    setResetSignal((signal) => signal + 1);
  }

  function openSky() {
    setGuideOpen(false);
    setSkyOpen(true);
  }

  function openGuide() {
    setSkyOpen(false);
    setFamilyBoardOpen(false);
    setFamilyPlansOpen(false);
    setFamilyRoomsOpen(false);
    setGuideOpen(true);
  }

  function openFamilyBoard() {
    setGuideOpen(false);
    setSkyOpen(false);
    setFamilyPlansOpen(false);
    setFamilyRoomsOpen(false);
    setFamilyBoardOpen(true);
  }

  function openFamilyPlans() {
    setGuideOpen(false);
    setSkyOpen(false);
    setFamilyBoardOpen(false);
    setFamilyRoomsOpen(false);
    setFamilyPlansOpen(true);
  }

  function openFamilyRooms() {
    setGuideOpen(false);
    setSkyOpen(false);
    setFamilyBoardOpen(false);
    setFamilyPlansOpen(false);
    setFamilyRoomsOpen(true);
  }

  function handleStageKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") setActiveGate((activeGate + 1) % gates.length);
    if (event.key === "ArrowLeft") setActiveGate((activeGate - 1 + gates.length) % gates.length);
  }

  function applyGuideProposal(proposal: GuideProposal) {
    const next = applyReviewedGuideProposal({
      globeMode,
      selectedMemberId,
      cosmicPreset,
      mapPreset,
      skyOpen,
      guideOpen,
    }, proposal);
    setGlobeMode(next.globeMode);
    setSelectedMemberId(next.selectedMemberId);
    setCosmicPreset(next.cosmicPreset);
    setMapPreset(next.mapPreset);
    setSkyOpen(next.skyOpen);
    setGuideOpen(next.guideOpen);
  }

  const guideContext: GuideContext = {
    globeMode,
    mapPreset,
    selectedMemberId,
    gateNumber: current.number,
    gateTitle: current.title,
  };

  return (
    <main className="app-shell app-shell--v4">
      <div className="star-field" aria-hidden="true" />
      <div className="nebula-field" aria-hidden="true" />

      <header className="topbar">
        <button className="brand" aria-label="Return to the SvobodeX home" onClick={resetWorld}>
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span><strong>SvobodeX</strong><small>Harmony is never broken</small></span>
        </button>
        <label className="global-search">
          <span aria-hidden="true">⌕</span>
          <input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the family field…" aria-label="Search SvobodeX" />
          <kbd>Ctrl K</kbd>
        </label>
        <div className="topbar-actions">
          <PersistentClock />
          <button className="profile-button" aria-label="Open Boda's profile" onClick={openFamilyRooms}>BO</button>
        </div>
      </header>

      {query ? (
        <section className="search-results" aria-label="Search results">
          <div className="search-results__heading"><span>{matches.length ? `${matches.length} matching rooms` : "No matching room yet"}</span><button onClick={() => setQuery("")}>Close</button></div>
          {matches.map((gate) => {
            const index = gates.indexOf(gate);
            return <button key={gate.number} onClick={() => selectGate(index)}><span style={{ background: gate.color }}>{gate.symbol}</span><strong>{gate.title}</strong><small>{gate.description}</small></button>;
          })}
        </section>
      ) : null}

      <section className="workspace workspace--v4">
        <aside className="family-rail" aria-label="Family rooms">
          <div className="rail-label"><span /> FAMILY HEARTHS</div>
          {familyLocations.map((member) => (
            <button
              key={member.id}
              className={`family-member ${selectedMemberId === member.id ? "is-active" : ""}`}
              title={`${member.name} · ${member.region}`}
              onClick={() => selectFamilyMember(member.id)}
              aria-pressed={selectedMemberId === member.id}
            >
              <span className="member-avatar" style={{ "--member-color": member.color } as CSSProperties}>{member.initials}</span>
              <span className="member-copy"><strong>{member.name}</strong><small>{member.region}</small></span>
              <i aria-hidden="true" />
            </button>
          ))}
          <div className="rail-thread"><span className="pulse-dot" /><strong>Family field</strong><small>4 people · private pilot</small></div>
        </aside>

        <section className={`world-stage world-stage--v4 ${mobileGlobeOpen ? "is-mobile-globe-open" : ""}`} aria-label="SvobodeX twelve-room world" tabIndex={0} onKeyDown={handleStageKey}>
          <div className="world-heading world-heading--v4">
            <div className="world-heading-actions">
              <button className="mobile-globe-toggle" onClick={() => setMobileGlobeOpen((open) => !open)} aria-expanded={mobileGlobeOpen}>
                {mobileGlobeOpen ? "Close globe" : "Globe"}
              </button>
              <div className="globe-mode-switch" aria-label="Globe surface">
                <button className={globeMode === "cosmic" ? "is-active" : ""} onClick={() => setGlobeMode("cosmic")}>Cosmic Earth</button>
                <button className={globeMode === "ground" ? "is-active" : ""} onClick={() => setGlobeMode("ground")}>Ground Map</button>
              </div>
              <button className="sky-toggle" onClick={openSky}><span aria-hidden="true">✦</span> Family Sky</button>
              <button className={`motion-toggle ${motionEnabled ? "is-active" : ""}`} onClick={() => setMotionEnabled((enabled) => !enabled)} aria-pressed={motionEnabled}>{motionEnabled ? "Motion on" : "Motion paused"}</button>
            </div>
          </div>

          <div className="world-viewport world-viewport--v4">
            <div className={`v4-globe-surfaces is-${globeMode}`}>
              <div className="v4-globe-surface v4-globe-surface--cosmic" aria-hidden={globeMode !== "cosmic"}>
                <CosmicGlobe
                  active={globeMode === "cosmic"}
                  selected={selectedMember}
                  motionEnabled={motionEnabled}
                  cameraPreset={cosmicPreset}
                  resetSignal={resetSignal}
                  onSelectFamily={selectFamilyMember}
                  className="svobodex-cosmic-surface"
                />
              </div>
              <div className="v4-globe-surface v4-globe-surface--ground" aria-hidden={globeMode !== "ground"}>
                <GroundMap active={globeMode === "ground"} selected={selectedMember} preset={mapPreset} motionEnabled={motionEnabled} />
                <div className="ground-map-hud">
                  <span>GOOGLE 3D DETAIL · FAMILY REGIONS</span>
                  <strong>{selectedMember ? selectedMember.region : "World to close-detail exploration"}</strong>
                  <p>Ground Map provides close Google 3D terrain detail. Cosmic Earth carries the calculated sunlight and terminator.</p>
                  <div aria-label="Ground map camera presets">
                    {(["world", "arizona", "city", "near", "detail"] as GroundMapPreset[]).map((preset) => (
                      <button key={preset} className={mapPreset === preset ? "is-active" : ""} onClick={() => setMapPreset(preset)}>{preset}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="v4-hearth-ring" data-mode={globeMode} aria-label="Twelve SvobodeX family rooms">
              {gates.map((gate, index) => (
                <button
                  key={gate.number}
                  className={`v4-hearth-cell ${activeGate === index ? "is-active" : ""}`}
                  style={{ "--angle": `${index * 30 - 90}deg`, "--gate-color": gate.color } as CSSProperties}
                  onClick={() => selectGate(index)}
                  aria-pressed={activeGate === index}
                  aria-label={`${gate.number}. ${gate.title}`}
                >
                  <b>{gate.number}</b><span>{gate.symbol}</span><strong>{gate.title}</strong>
                </button>
              ))}
            </div>

            <button className="craig-star craig-star--v4" onClick={openSky} title="A quiet family sky bookmark for Craig" aria-label="Open the Family Sky, with a quiet remembrance for Craig"><span aria-hidden="true">✦</span><small>Craig</small></button>
          </div>
          {selectedMember ? <FamilyLocationPanel member={selectedMember} onClose={resetWorld} /> : null}
        </section>

        <aside className="room-panel" style={{ "--room-color": current.color } as CSSProperties}>
          <div className="room-panel__topline"><span>{current.number} / 12</span><span className="prototype-pill">PILOT DATA</span></div>
          <div className="room-title"><span>{current.symbol}</span><div><small>{current.short}</small><h2>{current.title}</h2></div></div>
          <p className="room-description">{current.description}</p>
          <HearthCards hearthNumber={current.number} defaults={current.highlights} />
          <button className="enter-room" onClick={current.number === "01" ? openFamilyBoard : current.number === "02" ? openFamilyPlans : current.number === "03" ? openFamilyRooms : current.number === "06" ? openSky : undefined}>Enter {current.title}<span>→</span></button>
          <nav className="three-app-bridge" aria-label="Connected Svobodaverse apps">
            <small>CONNECTED APPS</small>
            <a href={firstBreathBridgeHref} target="_blank" rel="noopener noreferrer">First Breath <span>this laptop</span></a>
            <a href={heartStoneBridgeHref} target="_blank" rel="noopener noreferrer">HeartStone Atlas <span>this laptop</span></a>
            <p>Only this room name travels locally. Notes, Guide history, bios, and private data stay in their own app.</p>
          </nav>
          <div className="room-footer"><span className="bee-mark" aria-hidden="true">⬡</span><p><strong>Build the breath, not the universe.</strong><br />This loop stays useful, truthful, and small.</p></div>
        </aside>
      </section>

      <button className="guide-launcher" onClick={openGuide} aria-label="Open Global Guide chat"><span className="guide-orb" aria-hidden="true"><i /></span><span><strong>Global Guide</strong><small>Ask · find · prepare</small></span><b>⌃</b></button>
      <GlobalGuide open={guideOpen} localTestMode={localGuideTestMode} context={guideContext} contextLabel={selectedMember?.region ?? current.title} onClose={() => setGuideOpen(false)} onApplyProposal={applyGuideProposal} />

      <FamilyBoard open={familyBoardOpen} onClose={() => setFamilyBoardOpen(false)} />
      {familyBoardOpen ? <button className="drawer-scrim" onClick={() => setFamilyBoardOpen(false)} aria-label="Close Family Board" /> : null}
      <FamilyPlans open={familyPlansOpen} onClose={() => setFamilyPlansOpen(false)} />
      {familyPlansOpen ? <button className="drawer-scrim" onClick={() => setFamilyPlansOpen(false)} aria-label="Close Calendar and Plans" /> : null}
      <FamilyRooms open={familyRoomsOpen} onClose={() => setFamilyRoomsOpen(false)} />
      {familyRoomsOpen ? <button className="drawer-scrim" onClick={() => setFamilyRoomsOpen(false)} aria-label="Close Family Rooms" /> : null}

      <FamilySkyPanel open={skyOpen} onClose={() => setSkyOpen(false)} />
      {skyOpen ? <button className="drawer-scrim sky-scrim" onClick={() => setSkyOpen(false)} aria-label="Close Family Sky" /> : null}
      <nav className="site-legal-links" aria-label="SvobodeX policies">
        <Link href="/privacy">Privacy</Link><span>·</span><Link href="/terms">Terms</Link>
      </nav>
    </main>
  );
}
