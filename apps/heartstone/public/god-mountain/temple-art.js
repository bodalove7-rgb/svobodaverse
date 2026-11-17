const plates = new Map([
  ['Clear Quartz', 'alpha-quartz'],
  ['Silicon', 'silicon'],
  ['Oxygen', 'oxygen'],
]);
const photos = new Map([
  ['Clear Quartz', 'quartz'],
  ['Fluorite', 'fluorite'],
  ['Beryl', 'beryl'],
  ['Orthoclase', 'orthoclase'],
  ['Diopside', 'diopside'],
]);

let photoCatalog;

function addReference(parent, name, label, signal, getReference) {
  const details = document.createElement('details');
  details.className = 'exhibit-reference specimen-reference';
  const summary = document.createElement('summary');
  summary.textContent = label;
  const feedback = document.createElement('small');
  feedback.textContent = 'Image unavailable. Close and reopen to retry.';
  feedback.hidden = true;
  details.append(summary, feedback);
  details.addEventListener('toggle', async () => {
    if (!details.open || details.dataset.loaded) return;
    details.dataset.loaded = 'true';
    feedback.hidden = true;
    try {
      const reference = await getReference();
      if (!reference || !details.isConnected) return;
      const link = document.createElement('a');
      link.href = reference.link;
      link.target = '_blank';
      link.rel = 'noopener';
      const image = document.createElement('img');
      image.alt = name + ' · ' + label.toLowerCase();
      image.src = reference.src;
      link.append(image);
      const caption = document.createElement('small');
      caption.textContent = reference.credit;
      details.append(link, caption);
    } catch {
      delete details.dataset.loaded;
      feedback.hidden = false;
    }
  }, {signal});
  parent.append(details);
}

export function addSpecimenReferences(parent, name, signal) {
  const plate = plates.get(name);
  if (plate) {
    const src = './art/temple-plates/' + plate + '.webp';
    addReference(parent, name, 'Temple artwork', signal, () => ({
      src, link: src, credit: 'HeartStone Temple design archive · ' + (plate === 'alpha-quartz' ? 'Alpha Quartz' : name),
    }));
  }
  const photo = photos.get(name);
  if (photo) addReference(parent, name, 'Specimen photograph', signal, async () => {
    photoCatalog ??= fetch('/assets/earth-study/phenomenal-media.json').then(response => {
      if (!response.ok) throw new Error('Specimen photos unavailable');
      return response.json();
    }).catch(error => {
      photoCatalog = undefined;
      throw error;
    });
    const catalog = await photoCatalog;
    const record = catalog[photo].images[0];
    return { src: '/' + record.src, link: record.source, credit: record.credit + ' · CC0' };
  });
}
