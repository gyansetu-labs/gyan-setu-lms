import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Written by hand: the UPDATE statements give existing resources a slug made from their title.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "resources" ADD COLUMN "generate_slug" boolean DEFAULT true;
  ALTER TABLE "resources" ADD COLUMN "slug" varchar;
  ALTER TABLE "_resources_v" ADD COLUMN "version_generate_slug" boolean DEFAULT true;
  ALTER TABLE "_resources_v" ADD COLUMN "version_slug" varchar;
  UPDATE "resources" SET "slug" = trim(both '-' from regexp_replace(lower("title"), '[^[:alnum:]ऀ-ॿ]+', '-', 'g')), "generate_slug" = false WHERE "slug" IS NULL AND "title" IS NOT NULL;
  UPDATE "resources" r SET "slug" = r."slug" || '-' || r."id" WHERE EXISTS (SELECT 1 FROM "resources" o WHERE o."id" < r."id" AND o."subject_id" = r."subject_id" AND o."type" = r."type" AND o."slug" = r."slug");
  UPDATE "_resources_v" v SET "version_slug" = r."slug", "version_generate_slug" = false FROM "resources" r WHERE v."parent_id" = r."id" AND v."version_slug" IS NULL;
  CREATE INDEX "resources_slug_idx" ON "resources" USING btree ("slug");
  CREATE UNIQUE INDEX "subject_type_slug_idx" ON "resources" USING btree ("subject_id","type","slug");
  CREATE INDEX "_resources_v_version_version_slug_idx" ON "_resources_v" USING btree ("version_slug");
  CREATE INDEX "version_subject_version_type_version_slug_idx" ON "_resources_v" USING btree ("version_subject_id","version_type","version_slug");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "resources_slug_idx";
  DROP INDEX "subject_type_slug_idx";
  DROP INDEX "_resources_v_version_version_slug_idx";
  DROP INDEX "version_subject_version_type_version_slug_idx";
  ALTER TABLE "resources" DROP COLUMN "generate_slug";
  ALTER TABLE "resources" DROP COLUMN "slug";
  ALTER TABLE "_resources_v" DROP COLUMN "version_generate_slug";
  ALTER TABLE "_resources_v" DROP COLUMN "version_slug";`)
}
