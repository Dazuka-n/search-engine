import { toolsRepository } from './toolsRepository.js';
import { DUMMY_TOOLS } from './seedData.js';

export function seedIfEmpty() {
  if (toolsRepository.count() === 0) {
    for (const tool of DUMMY_TOOLS) {
      toolsRepository.create(tool);
    }
    return DUMMY_TOOLS.length;
  }
  return 0;
}

const isMain = process.argv[1] && process.argv[1].endsWith('seed.js');
if (isMain) {
  toolsRepository.clearAll();
  for (const tool of DUMMY_TOOLS) {
    toolsRepository.create(tool);
  }
  console.log(`Seeded ${DUMMY_TOOLS.length} tools into SQLite database.`);
}
