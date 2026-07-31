import { getSampleCharacter } from '../../../../packages/canon/src/index.js';

export class InMemoryState {
  constructor({ now = () => new Date().toISOString() } = {}) {
    this.now = now;
    this.characters = new Map();
    const sample = getSampleCharacter();
    this.characters.set(sample.id, sample);
    this.saves = new Map();
    this.news = new Map();
  }

  listCharacters() { return structuredClone([...this.characters.values()]); }
  getCharacter(id) { return structuredClone(this.characters.get(id) || null); }
  putCharacter(id, value) {
    const record = structuredClone({ ...value, id });
    this.characters.set(id, record);
    return structuredClone(record);
  }
  deleteCharacter(id) { return this.characters.delete(id); }

  listSaves() { return structuredClone([...this.saves.values()]); }
  getSave(slotId) { return structuredClone(this.saves.get(slotId) || null); }
  writeSave(slotId, state) {
    const previous = this.saves.get(slotId);
    const record = {
      slotId,
      revision: (previous?.revision || 0) + 1,
      updatedAt: this.now(),
      state: structuredClone(state)
    };
    this.saves.set(slotId, record);
    return structuredClone(record);
  }
  deleteSave(slotId) { return this.saves.delete(slotId); }

  listNews() { return structuredClone([...this.news.values()]); }
  getNews(id) { return structuredClone(this.news.get(id) || null); }
}
