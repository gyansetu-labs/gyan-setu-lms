import * as migration_20261224_194910_initial from './20261224_194910_initial';

export const migrations = [
  {
    up: migration_20261224_194910_initial.up,
    down: migration_20261224_194910_initial.down,
    name: '20261224_194910_initial'
  },
];
