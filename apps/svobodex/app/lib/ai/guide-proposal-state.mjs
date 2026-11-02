/**
 * Pure UI state transition for a reviewed Global Guide proposal.
 * Calling this function does not touch the map, browser, storage, or network.
 * The page applies the returned state only after the family member presses
 * Apply in the visible proposal card.
 */
export function applyReviewedGuideProposal(current, proposal) {
  if (proposal.action === "set_globe_mode") {
    return { ...current, globeMode: proposal.target };
  }
  if (proposal.action === "focus_family") {
    return {
      ...current,
      selectedMemberId: proposal.target,
      cosmicPreset: "selected",
      mapPreset: "place",
    };
  }
  if (proposal.action === "set_map_preset") {
    return { ...current, globeMode: "ground", mapPreset: proposal.target };
  }
  return { ...current, skyOpen: true, guideOpen: false };
}
