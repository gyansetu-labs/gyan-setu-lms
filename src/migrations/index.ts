import * as migration_20261224_194910_initial from './20261224_194910_initial';
import * as migration_20261224_202523_add_raw_resource_type from './20261224_202523_add_raw_resource_type';

export const migrations = [
  {
    up: migration_20261224_194910_initial.up,
    down: migration_20261224_194910_initial.down,
    name: '20261224_194910_initial',
  },
  {
    up: migration_20261224_202523_add_raw_resource_type.up,
    down: migration_20261224_202523_add_raw_resource_type.down,
    name: '20261224_202523_add_raw_resource_type'
  },
];
