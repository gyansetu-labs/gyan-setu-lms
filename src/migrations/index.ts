import * as migration_20261224_194910_initial from './20261224_194910_initial';
import * as migration_20261225_035807_add_resource_slug from './20261225_035807_add_resource_slug';

export const migrations = [
  {
    up: migration_20261224_194910_initial.up,
    down: migration_20261224_194910_initial.down,
    name: '20261224_194910_initial',
  },
  {
    up: migration_20261225_035807_add_resource_slug.up,
    down: migration_20261225_035807_add_resource_slug.down,
    name: '20261225_035807_add_resource_slug'
  },
];
