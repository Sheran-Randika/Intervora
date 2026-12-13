import * as migration_20261212_160023_initial from './20261212_160023_initial';
import * as migration_20261212_160100_search_trigram from './20261212_160100_search_trigram';
import * as migration_20261213_064024_storage_fields from './20261213_064024_storage_fields';

export const migrations = [
  {
    up: migration_20261212_160023_initial.up,
    down: migration_20261212_160023_initial.down,
    name: '20261212_160023_initial',
  },
  {
    up: migration_20261212_160100_search_trigram.up,
    down: migration_20261212_160100_search_trigram.down,
    name: '20261212_160100_search_trigram',
  },
  {
    up: migration_20261213_064024_storage_fields.up,
    down: migration_20261213_064024_storage_fields.down,
    name: '20261213_064024_storage_fields'
  },
];
