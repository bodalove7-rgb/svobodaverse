/* Room-scoped activity ownership. Deliberate whole-app weather and travel playback remain explicit choices. */
(function(root){'use strict';let last='';
function sync(){const route=root.location.hash||'#home',view=route.slice(1).split('/')[0]||'home';if(route===last)return;last=route;
 if(!route.startsWith('#classroom/sri-yantra-room'))root.SVOBODAVERSE_SRI_YANTRA?.pauseGuide?.('Paused on leaving this room. Press Play sequence to resume.');
 if(!route.startsWith('#classroom/resonance-chamber')&&root.SVOBODAVERSE_RESONANCE_AUDIO?.getState().dialogOpen)root.SVOBODAVERSE_RESONANCE_AUDIO.close();
 if(view!=='classroom'&&view!=='viewer-hub')root.SVO_GEO_LAB?.stop();
 if(view!=='chakras')root.SVO_CHAKRA_RADIANCE?.pauseRoomCycle?.();
}
function stop(){root.SVO_BODY3D?.get()?.pauseFlow('Paused from Viewer Directory. Press Play to resume.');root.SVO_BODY3D?.get()?.cordStudy?.pause();root.SVO_BODY3D?.get()?.studyTools?.stopFollow();const travel=root.SVO_PORTABLE_STUDY?.get();travel?.pauseFlow('Paused from Viewer Directory.');travel?.cordStudy?.pause();travel?.studyTools?.stopFollow();root.SVO_GEO_LAB?.stop();root.SVOBODAVERSE_SRI_YANTRA?.pauseGuide?.();root.SVOBODAVERSE_RESONANCE_AUDIO?.stopAll();root.SVO_COLOR_LAB?.pause?.();root.SVO_STAR_LAB?.pause?.();root.SVO_GEM_CUTS?.pause?.();root.LAPIDIS_GLOBE?.pause?.();root.SVO_CHAKRA_RADIANCE?.pauseRoomCycle?.();}
const queued=()=>queueMicrotask(sync);document.addEventListener('click',queued);root.addEventListener('hashchange',sync);root.addEventListener('popstate',sync);document.addEventListener('visibilitychange',()=>{if(document.hidden){root.SVOBODAVERSE_SRI_YANTRA?.pauseGuide?.('Paused while the tab is hidden.');root.SVO_GEO_LAB?.stop();}});
root.SVO_ACTIVITY={sync,pauseRoomTools:stop,state:()=>({route:last,policy:'Room playback stops on leave; explicit travel playback and whole-app ambience are separate.'})};
})(window);
