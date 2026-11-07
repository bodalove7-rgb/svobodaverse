/* Realm IDs follow the standalone First Breath selector and realm-formations-v05.json. */
(() => {
  const realms = {
  "RL01": "Angel Realm",
  "RL02": "Plant Realm",
  "RL03": "Crystal Realm",
  "RL04": "Master Realm",
  "RL05": "Animal Realm",
  "RL06": "Oil Realm",
  "RL07": "Lightning Realm",
  "RL08": "Chakra Realm",
  "RL09": "Meridian Realm",
  "RL10": "Pulse Realm",
  "RL11": "Rainbow Realm",
  "RL12": "Bagua Realm",
  "RL13": "Anatomical Resonance Realm",
  "RL14": "Elohim Realm",
  "RL15": "Ascension Realm",
  "RL16": "Qi Realm",
  "RL17": "Galactic Realm",
  "RL18": "Brightfield Resonance Realm",
  "RL19": "Sacred-Scientific Realm",
  "RL20": "Reflexology Realm",
  "RL21": "Healing Realm",
  "RL22": "Twelve Breaths Realm"
};
  function realmOptions() {
    const entries = Object.entries(realms);
    const options = items => items.map(([id, name]) => `<option value="${id}">${name}</option>`).join("");
    return '<option value="">Choose a realm (optional)</option>' +
      '<optgroup label="First twelve realms">' + options(entries.slice(0, 12)) + '</optgroup>' +
      '<optgroup label="Additional First Breath realms">' + options(entries.slice(12)) + '</optgroup>';
  }
  window.SVO_JOURNAL_FIELDS = { realms, realmOptions };

  class JournalTagPicker extends HTMLElement {
    connectedCallback() {
      if (this.children.length) return;
      this.groups = [];
      const groups = new Map();
      const add = (group, label, id, originalMood) => {
        if (!groups.has(group)) groups.set(group, new Map());
        const terms = groups.get(group);
        const key = label.toLowerCase();
        const term = terms.get(key) || { label, ids: [], mood: false };
        if (id) term.ids.push(id);
        term.mood ||= originalMood;
        terms.set(key, term);
      };
      for (const label of window.FIRST_BREATH_DAILY.moodTags) add("Emotional", label, null, true);
      for (const [id, label, group] of window.SVO_JOURNAL_TERMS) add(group, label, id, group === "Emotional");
      for (const [name, terms] of groups) this.addGroup(name, [...terms.values()]);
    }
    restoreSelection(ids, moods) {
      const selectedIds = new Set(ids), selectedMoods = new Set(moods);
      for (const group of this.groups) group.restore(selectedIds, selectedMoods);
    }
    addGroup(name, all) {
      const details = document.createElement("details");
      const heading = document.createElement("summary");
      const size = document.createElement("select");
      const search = document.createElement("input");
      const previous = document.createElement("button");
      const next = document.createElement("button");
      const status = document.createElement("span");
      const list = document.createElement("div");
      const hidden = document.createElement("div");
      const selected = new Set();
      let offset = 0;
      size.setAttribute("aria-label", name + " tags per page");
      for (const n of [10, 20, 30, 50, 70, 100]) size.append(new Option(n + " per page", n));
      size.append(new Option("All", all.length));
      list.className="journal-chip-flow";
      search.type = "search";
      search.placeholder = "Find a tag";
      search.setAttribute("aria-label", "Find " + name.toLowerCase() + " tags");
      previous.type = next.type = "button";
      previous.textContent = "Previous";
      next.textContent = "Next";
      status.setAttribute("aria-live", "polite");
      const field = (key, value) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = value;
        hidden.append(input);
      };
      const update = () => {
        heading.textContent = name + " (" + selected.size + " selected)";
        hidden.replaceChildren();
        for (const term of selected) {
          if (term.mood) field("moodTags", term.label);
          for (const id of term.ids) field("journalTermIds", id);
        }
      };
      const draw = () => {
        const result = all.filter(term => term.label.toLowerCase().includes(search.value.trim().toLowerCase()));
        const pageSize = Number(size.value);
        list.replaceChildren();
        for (const term of result.slice(offset, offset + pageSize)) {
          const label = document.createElement("label");
          label.className = "daily-mood-chip";
          const input = document.createElement("input");
          input.type = "checkbox";
          input.checked = selected.has(term);
          input.addEventListener("change", () => {
            if (input.checked) {
              selected.add(term);
              const writing=this.closest("form")?.querySelector('[name="freeReflection"]');
              if(writing){
                const separator=writing.value && !/\s$/.test(writing.value)?", ":"";
                writing.value+=separator+term.label;
                writing.dispatchEvent(new Event("input",{bubbles:true}));
              }
            }
            else selected.delete(term);
            update();
          });
          label.append(input, document.createTextNode(term.label));
          list.append(label);
        }
        previous.disabled = offset === 0;
        next.disabled = offset + pageSize >= result.length;
        status.textContent = result.length ? ` ${offset + 1}–${Math.min(offset + pageSize, result.length)} of ${result.length} ` : " No matching tags ";
      };
      size.onchange = search.oninput = () => { offset = 0; draw(); };
      previous.onclick = () => { offset -= Number(size.value); draw(); };
      next.onclick = () => { offset += Number(size.value); draw(); };
      this.groups.push({restore(ids,moods) {
        selected.clear();
        for (const term of all) if(term.ids.some(id=>ids.has(id))||(term.mood&&moods.has(term.label))) selected.add(term);
        update();draw();
      }});
      details.className = "daily-advanced";
      details.append(heading, search, size, previous, status, next, list, hidden);
      this.append(details);
      update();
      draw();
    }
  }
  customElements.define("journal-tag-picker", JournalTagPicker);
})();
