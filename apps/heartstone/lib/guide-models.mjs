export const SOL_MODEL = 'gpt-6.1-sol';
export const SOL_EFFORTS = Object.freeze(['low', 'medium', 'high', 'xhigh', 'max']);

export function guideSelection(engine = 'terra', effort) {
  if (engine === 'terra' && effort === undefined) return {engine, effort:null};
  if (engine === 'sol' && (effort === undefined || SOL_EFFORTS.includes(effort))) {
    return {engine, effort:effort ?? 'medium'};
  }
  return null;
}

export function guideModel(env, selection, mode) {
  const engine = selection?.engine ?? 'terra';
  if (engine === 'sol') {
    return {engine, label:'Svobo-Sol', requestedModel:SOL_MODEL, effort:selection.effort};
  }
  return {engine, label:'Svobo-Terra', requestedModel:env.SVOBODAVERSE_GUIDE_MODEL || 'gpt-5.6-terra',
    effort:mode === 'deep' ? 'medium' : 'low'};
}
