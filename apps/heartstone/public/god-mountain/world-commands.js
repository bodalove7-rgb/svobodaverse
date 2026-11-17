export function worldName(value) {
  return String(value??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
}

export function worldCommand(value) {
  const text=String(value??'').replace(/[’‘]/g,"'").trim();
  if(!text||text.length>600||/\b(?:don't|dont|do not|never|without)\b/i.test(text))return null;
  const phrase=text.replace(/^(?:(?:hey\s+)?svobo[ -]?guide[, ]+|please[, ]+|(?:can|could|would) you\s+)*/i,'')
    .replace(/[.?!]+$/,'').trim();
  if(/^(?:where am i|(?:what(?:'s| is)|show me what(?:'s| is)) (?:nearby|near me)|show nearby(?: exhibits)?)$/i.test(phrase))return {type:'nearby'};
  if(/^(?:next(?: stop)?|continue(?: (?:the|my))? (?:tour|journey)|take me to the next stop)$/i.test(phrase))return {type:'next'};
  if(/^(?:(?:end|stop) (?:the |my )?(?:tour|journey))$/i.test(phrase))return {type:'end'};
  if(/^(?:go back|return to (?:my |the )?(?:last|previous) (?:exhibit|stop))$/i.test(phrase))return {type:'back'};
  if(/^(?:start|show me|take me on|give me|lead me on)\s+(?:(?:a|the)\s+)?(?:(?:mineral|animal)[ -]+(?:and[ -]+)?(?:animal|mineral)?[ -]+)?(?:tour|journey|expedition)(?:\b.*)?$/i.test(phrase))return {type:'tour'};
  if(/^(?:show me|start|take me on)\s+.*\b(?:tour|journey)\b.*\b(?:minerals?|animals?|totems?)\b/i.test(phrase))return {type:'tour'};
  const visit=phrase.match(/^(?:take me to|go to|walk me to|show me|bring me to|find|open)\s+(?:the\s+)?(.+?)(?:\s+and\s+(?:help me explore|help me study it|show me around))?$/i);
  if(!visit||/^(?:how|why|what|when|where|whether|if|everything|a picture)\b/i.test(visit[1]))return null;
  const name=worldName(visit[1]);
  return name?{type:'visit',name:name==='adghanite'?'afghanite':name}:null;
}
