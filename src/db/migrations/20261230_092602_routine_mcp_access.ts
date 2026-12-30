import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Existing keys inherit only the permissions they already have for both pages and resources.
  await db.execute(sql`
  ALTER TABLE "payload_mcp_api_keys" ADD COLUMN "routines_find" boolean DEFAULT true;
  ALTER TABLE "payload_mcp_api_keys" ADD COLUMN "routines_create" boolean DEFAULT true;
  ALTER TABLE "payload_mcp_api_keys" ADD COLUMN "routines_update" boolean DEFAULT true;

  UPDATE "payload_mcp_api_keys" SET
    "routines_find" = ("pages_find" AND "resources_find") IS TRUE,
    "routines_create" = ("pages_create" AND "resources_create" AND "pages_find" AND "resources_find") IS TRUE,
    "routines_update" = ("pages_update" AND "resources_update" AND "pages_find" AND "resources_find") IS TRUE;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "payload_mcp_api_keys" DROP COLUMN "routines_find";
  ALTER TABLE "payload_mcp_api_keys" DROP COLUMN "routines_create";
  ALTER TABLE "payload_mcp_api_keys" DROP COLUMN "routines_update";`)
}
