// Fixed, public application routing only. No user text, keys or private context.
export const SHARED_GUIDE_ORIGIN="https://svobodaverse-heartstone.bodalove7.chatgpt.site";
export function sharedGuideUrl(embedded=false){
  return SHARED_GUIDE_ORIGIN+"/terra-chat/?sourceApp=svobodex"+(embedded?"&embedded=1":"");
}
