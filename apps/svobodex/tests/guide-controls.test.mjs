import test from 'node:test';
import assert from 'node:assert/strict';
import * as controls from '../app/lib/ai/guide-controls.ts';
test('each Studio choice disables only its matching server tool and legacy clients retain both',()=>{
 for(const documents of [true,false]) for(const images of [true,false]){
  const options=controls.parseStudioSettings({documents,images});
  assert.equal(controls.studioToolEnabled('prepare_document_draft',options),documents);
  assert.equal(controls.studioToolEnabled('prepare_image_prompt',options),images);
 }
 assert.equal(controls.studioToolEnabled('prepare_document_draft',undefined),true);
 assert.equal(controls.studioToolEnabled('prepare_image_prompt',undefined),true);
 assert.equal(controls.studioToolEnabled('unknown',{}),false);
});
test('proposal-only responses identify globe, image prompt and document truthfully',()=>{
 assert.match(controls.proposalFallback('globe'),/globe/);
 assert.match(controls.proposalFallback('document'),/document draft/);
 assert.match(controls.proposalFallback('image'),/image prompt/);
 assert.doesNotMatch(controls.proposalFallback('image'),/generated|created|globe/);
});
