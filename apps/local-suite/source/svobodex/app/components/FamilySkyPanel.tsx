"use client";

export function FamilySkyPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <aside className={`family-sky-panel ${open ? "is-open" : ""}`} aria-hidden={!open} aria-label="Family Sky foundation">
      <div className="family-sky-panel__header">
        <div><span>ROOM 06 &middot; FAMILY SKY</span><h2>The sky above every hearth.</h2></div>
        <button onClick={onClose} aria-label="Close Family Sky">&times;</button>
      </div>
      <div className="sky-preview" aria-label="Illustrative astronomy-engine foundation">
        <div className="ecliptic-line"><span>THE ECLIPTIC</span></div>
        <button className="sky-object sky-object--sun"><i />Sun<small>Live position planned</small></button>
        <button className="sky-object sky-object--moon"><i />Moon<small>Own inclined path</small></button>
        <button className="sky-object sky-object--galaxy"><i />Andromeda<small>Click to learn</small></button>
        <button className="craig-bookmark"><i />Craig's Star<small>A quiet family bookmark</small></button>
      </div>
      <div className="sky-layer-grid">
        <div><span>01</span><strong>Live Now</strong><small>Sun, Moon, planets and Arizona horizon</small></div>
        <div><span>02</span><strong>100-Year Journey</strong><small>Move through time without confusing it with the real clock</small></div>
        <div><span>03</span><strong>Deep Sky</strong><small>Zoom into stars, nebulae, galaxies and survey imagery</small></div>
        <div><span>04</span><strong>Family Viewpoints</strong><small>Phoenix and Rim Country, always approximate</small></div>
      </div>
      <p className="sky-boundary">Visual foundation only in this release. Accurate positions will use WorldWide Telescope, Astronomy Engine, and NASA/JPL data rather than invented points.</p>
    </aside>
  );
}
