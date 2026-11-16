const sources = 'https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-';
const region = {
  head:'head-and-neck',back:'back-region',arm:'upper-limb',chest:'thorax',abdomen:'abdominal-region',leg:'lower-limb'
};
// Cards describe the whole muscle; some model meshes represent individual heads.
export const attachmentStudies = [
  ['Sternocleidomastoid','head','Sternal and medial clavicular origins to the mastoid process and superior nuchal line.','On the model, trace the two origins to the side of the skull. The carotid sheath lies deep to this muscle.'],
  ['Latissimus dorsi','back','Lower thoracic spine, thoracolumbar fascia, posterior iliac crest and lower ribs converge on the floor of the humeral intertubercular groove.','In the model, compare the broad back origin with the narrow upper-arm attachment.'],
  ['Brachioradialis','arm','Lateral supracondylar ridge of the humerus to the lateral distal radius near the styloid process.','With the elbow supported, observe the outer forearm during gentle elbow flexion with thumb upward.'],
  ['Supinator','arm','Lateral elbow and proximal ulna to the proximal radius.','Use the model to study its deep course around the proximal radius.'],
  ['Flexor carpi radialis','arm','Medial epicondyle through the common flexor tendon to bases of the second and third metacarpals.','On the model, follow the tendon across the front of the wrist toward the hand.'],
  ['Flexor carpi ulnaris','arm','Medial epicondyle and proximal ulna to the pisiform, hamate and base of the fifth metacarpal.','On the model, follow the ulnar side of the forearm toward the little-finger side of the wrist.'],
  ['Extensor carpi radialis longus','arm','Distal lateral supracondylar ridge of the humerus to the dorsal base of the second metacarpal.','On the model, follow the tendon over the back of the wrist toward the index metacarpal.'],
  ['Extensor carpi ulnaris','arm','Lateral epicondyle through the common extensor tendon and posterior ulna to the base of the fifth metacarpal.','On the model, follow the tendon on the little-finger side of the wrist.'],
  ['Gluteus maximus','leg','Posterior ilium, sacrum, coccyx and sacrotuberous ligament to the iliotibial tract and gluteal tuberosity.','On the model, compare the broad posterior origin with its outer thigh and femoral attachments.'],
  ['Vastus lateralis','leg','Lateral femur and linea aspera to the patella through the quadriceps tendon.','On the model, follow the outer thigh muscle to the kneecap.'],
  ['Biceps femoris','leg','Long head from the ischial tuberosity and short head from the femur to the head of the fibula.','Use the model to follow the two heads along the outer back of the thigh.'],
  ['Fibularis longus','leg','Lateral fibula to the medial cuneiform and base of the first metatarsal, passing beneath the foot.','On the model, follow the tendon behind the lateral ankle toward the sole.'],

  ['Sartorius','leg','Front of the iliac spine to the upper inner shin at the pes anserinus.','Trace the diagonal strap across the model thigh from outer hip toward inner knee.'],
  ['Gracilis','leg','Pubis to the medial proximal tibia at the pes anserinus.','Follow the model along the inner thigh and across the knee.'],
  ['Semitendinosus','leg','Ischial tuberosity to the medial upper tibia.','Compare its long distal tendon with the other tendons at the pes anserinus.'],
  ['Gastrocnemius','leg','Two heads from the distal femur join the calcaneal tendon at the heel.','Observe the two calf contours during a comfortable heel raise.'],
  ['Brachialis','arm','Anterior distal humerus to the tuberosity and coronoid region of the ulna.','Hide biceps in the model to see the deep elbow flexor underneath.'],
  ['Pronator teres','arm','Medial epicondyle and coronoid process to the middle lateral radius.','Follow the oblique path between the two forearm bones in the model.'],
  ['Pronator quadratus','arm','Distal anterior ulna to distal anterior radius.','Study this deep square muscle on the model underneath the long flexor tendons.'],
  ['Anconeus','arm','Lateral humeral epicondyle to proximal posterior ulna and outer olecranon.','Use the back of the modeled elbow to orient its short triangular course.'],
  ['Masseter','head','Zygomatic arch to the outer ramus and angle of the mandible.','Closes the jaw. Observe the cheek near the back teeth as you gently close and relax the jaw.'],
  ['Temporalis','head','Temporal fossa and fascia to the mandibular coronoid process.','Elevates the jaw. Lightly rest fingertips at the temple and compare jaw closure with relaxation.'],
  ['Trapezius','back','Occiput, nuchal ligament and lower cervical to thoracic spinous processes to the lateral clavicle, acromion and scapular spine.','Observe the shoulder blade as you shrug and lower your shoulders.'],
  ['Deltoid','arm','Lateral clavicle, acromion and scapular spine to the deltoid tuberosity of the humerus.','At the outer shoulder, notice the muscle belly changing shape as the arm is raised slightly.'],
  ['Biceps brachii','arm','From the scapula at the coracoid and above the glenoid to the radial tuberosity and forearm fascia.','Observe the front of the upper arm while bending the elbow with the palm facing up.'],
  ['Triceps brachii','arm','Scapula below the glenoid and posterior humerus to the olecranon.','With the arm supported, locate the bony tip at the back of the elbow. The tendon approaches it from above.'],
  ['Palmaris longus','arm','Medial epicondyle to the flexor retinaculum and palmar aponeurosis.','Look at the palm side of the wrist during gentle wrist flexion. This tendon is naturally absent in some people.'],
  ['External intercostal','chest','Span neighboring ribs, from the lower edge of one rib to the upper edge of the one below.','Study the direction between ribs on the model. Observe the rib cage expand during a comfortable breath.'],
  ['Diaphragm','chest','Lower sternum, lower ribs and lumbar attachments converge into the central tendon.','Follow the dome on the model and observe rib movement during breathing. The central tendon lies deep.'],
  ['Rectus abdominis','abdomen','Pubic crest and symphysis to the xiphoid and costal cartilages of ribs five through seven.','Trace the two muscle columns on the model beside the midline.'],
  ['Gluteus medius','leg','Outer ilium between the gluteal lines to the lateral greater trochanter.','Use the outer hip as a surface reference. Study the deeper insertion on the model.'],
  ['Rectus femoris','leg','Anterior inferior iliac spine and the region above the acetabulum to the patella, continuing through the patellar ligament to the tibial tuberosity.','With the thigh supported, observe the front thigh when straightening the knee.'],
  ['Tibialis anterior','leg','Lateral tibia and interosseous membrane to the medial cuneiform and base of the first metatarsal.','Raise the forefoot gently. Follow the contracting muscle beside the shin toward the tendon across the front of the ankle.'],
  ['Soleus','leg','Posterior tibia and proximal fibula to the heel through the calcaneal tendon.','Identify the shared Achilles tendon behind the ankle. The tendon alone cannot distinguish soleus from gastrocnemius.']
];
export function studyFor(entry){
  if(entry.layer!=='muscles') return;
  const text=String(entry.rawName||'').toLowerCase();
  return attachmentStudies.find(([name])=>text.includes(name.toLowerCase()));
}
function link(label,url){
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=label;return a;
}
export function appendAttachmentCard(host,entry){
  const study=studyFor(entry);
  if(!study)return;
  const [name,area,attachment,observation]=study;
  const card=document.createElement('section');
  const h=document.createElement('h4');h.textContent=name+' · attachments';
  const p=document.createElement('p');p.textContent=attachment;
  const q=document.createElement('p');q.textContent=observation;
  card.append(h,p,q,link('Regional muscle anatomy · UAMS',sources+region[area]+'/'));
  host.append(card);
}
export function attachmentDirectory(panel,onChoose){
  const box=document.createElement('details');
  const heading=document.createElement('summary');heading.textContent='Attachments and surface study';
  const intro=document.createElement('p');intro.textContent='Choose a muscle, then select a side or mesh in the directory. The model highlights the named structure. Attachment descriptions refer to the whole muscle.';
  const label=document.createElement('label');label.textContent='Muscle study ';
  const select=document.createElement('select');select.add(new Option('Choose a muscle',''));
  for(const [name] of attachmentStudies)select.add(new Option(name,name));
  select.onchange=()=>{if(select.value)onChoose(select.value);};
  label.append(select);
  box.append(heading,intro,label,document.createElement('br'),link('Regional references for muscles, bones, fascia and joints · UAMS','https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/'),document.createElement('br'),link('Surface landmarks for examination · Stanford','https://med.stanford.edu/e4c/benchmarks/_jcr_content/main/panel_builder_0/panel_1/download_6/file.res/MSK%20Benchmarks%20%28updated%20August%202018%29.pdf'));
  panel.append(box);
}
