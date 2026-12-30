import * as migration_20261224_194910_initial from './20261224_194910_initial';
import * as migration_20261225_035807_add_resource_slug from './20261225_035807_add_resource_slug';
import * as migration_20261225_061312_remove_search from './20261225_061312_remove_search';
import * as migration_20261225_064947_page_path from './20261225_064947_page_path';
import * as migration_20261225_065625_remove_posts from './20261225_065625_remove_posts';
import * as migration_20261225_065942_remove_chapters_and_categories from './20261225_065942_remove_chapters_and_categories';
import * as migration_20261225_070229_role_order from './20261225_070229_role_order';
import * as migration_20261225_080502_remove_school_and_teacher_roles from './20261225_080502_remove_school_and_teacher_roles';
import * as migration_20261225_171119_remove_model_questions from './20261225_171119_remove_model_questions';
import * as migration_20261226_061018_add_ai_keys from './20261226_061018_add_ai_keys';
import * as migration_20261226_163242_optional_team_member_role from './20261226_163242_optional_team_member_role';
import * as migration_20261226_165319_content_team_group from './20261226_165319_content_team_group';
import * as migration_20261230_091414_add_routines from './20261230_091414_add_routines';
import * as migration_20261230_092602_routine_mcp_access from './20261230_092602_routine_mcp_access';

export const migrations = [
  {
    up: migration_20261224_194910_initial.up,
    down: migration_20261224_194910_initial.down,
    name: '20261224_194910_initial',
  },
  {
    up: migration_20261225_035807_add_resource_slug.up,
    down: migration_20261225_035807_add_resource_slug.down,
    name: '20261225_035807_add_resource_slug',
  },
  {
    up: migration_20261225_061312_remove_search.up,
    down: migration_20261225_061312_remove_search.down,
    name: '20261225_061312_remove_search',
  },
  {
    up: migration_20261225_064947_page_path.up,
    down: migration_20261225_064947_page_path.down,
    name: '20261225_064947_page_path',
  },
  {
    up: migration_20261225_065625_remove_posts.up,
    down: migration_20261225_065625_remove_posts.down,
    name: '20261225_065625_remove_posts',
  },
  {
    up: migration_20261225_065942_remove_chapters_and_categories.up,
    down: migration_20261225_065942_remove_chapters_and_categories.down,
    name: '20261225_065942_remove_chapters_and_categories',
  },
  {
    up: migration_20261225_070229_role_order.up,
    down: migration_20261225_070229_role_order.down,
    name: '20261225_070229_role_order',
  },
  {
    up: migration_20261225_080502_remove_school_and_teacher_roles.up,
    down: migration_20261225_080502_remove_school_and_teacher_roles.down,
    name: '20261225_080502_remove_school_and_teacher_roles',
  },
  {
    up: migration_20261225_171119_remove_model_questions.up,
    down: migration_20261225_171119_remove_model_questions.down,
    name: '20261225_171119_remove_model_questions',
  },
  {
    up: migration_20261226_061018_add_ai_keys.up,
    down: migration_20261226_061018_add_ai_keys.down,
    name: '20261226_061018_add_ai_keys',
  },
  {
    up: migration_20261226_163242_optional_team_member_role.up,
    down: migration_20261226_163242_optional_team_member_role.down,
    name: '20261226_163242_optional_team_member_role',
  },
  {
    up: migration_20261226_165319_content_team_group.up,
    down: migration_20261226_165319_content_team_group.down,
    name: '20261226_165319_content_team_group',
  },
  {
    up: migration_20261230_091414_add_routines.up,
    down: migration_20261230_091414_add_routines.down,
    name: '20261230_091414_add_routines',
  },
  {
    up: migration_20261230_092602_routine_mcp_access.up,
    down: migration_20261230_092602_routine_mcp_access.down,
    name: '20261230_092602_routine_mcp_access'
  },
];
