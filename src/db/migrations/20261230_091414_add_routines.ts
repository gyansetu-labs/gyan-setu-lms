import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_routines_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__routines_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "routines" (
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar,
    "generate_slug" boolean DEFAULT true,
    "slug" varchar,
    "published_at" timestamp(3) with time zone,
    "summary" varchar,
    "content" jsonb,
    "meta_title" varchar,
    "meta_image_id" integer,
    "meta_description" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "_status" "enum_routines_status" DEFAULT 'draft'
  );

  CREATE TABLE "_routines_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_title" varchar,
    "version_generate_slug" boolean DEFAULT true,
    "version_slug" varchar,
    "version_published_at" timestamp(3) with time zone,
    "version_summary" varchar,
    "version_content" jsonb,
    "version_meta_title" varchar,
    "version_meta_image_id" integer,
    "version_meta_description" varchar,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "version__status" "enum__routines_v_version_status" DEFAULT 'draft',
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "latest" boolean,
    "autosave" boolean
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "routines_id" integer;
  ALTER TABLE "routines" ADD CONSTRAINT "routines_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_routines_v" ADD CONSTRAINT "_routines_v_parent_id_routines_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."routines"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_routines_v" ADD CONSTRAINT "_routines_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "routines_slug_idx" ON "routines" USING btree ("slug");
  CREATE INDEX "routines_meta_meta_image_idx" ON "routines" USING btree ("meta_image_id");
  CREATE INDEX "routines_updated_at_idx" ON "routines" USING btree ("updated_at");
  CREATE INDEX "routines_created_at_idx" ON "routines" USING btree ("created_at");
  CREATE INDEX "routines__status_idx" ON "routines" USING btree ("_status");
  CREATE INDEX "_routines_v_parent_idx" ON "_routines_v" USING btree ("parent_id");
  CREATE INDEX "_routines_v_version_version_slug_idx" ON "_routines_v" USING btree ("version_slug");
  CREATE INDEX "_routines_v_version_meta_version_meta_image_idx" ON "_routines_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_routines_v_version_version_updated_at_idx" ON "_routines_v" USING btree ("version_updated_at");
  CREATE INDEX "_routines_v_version_version_created_at_idx" ON "_routines_v" USING btree ("version_created_at");
  CREATE INDEX "_routines_v_version_version__status_idx" ON "_routines_v" USING btree ("version__status");
  CREATE INDEX "_routines_v_created_at_idx" ON "_routines_v" USING btree ("created_at");
  CREATE INDEX "_routines_v_updated_at_idx" ON "_routines_v" USING btree ("updated_at");
  CREATE INDEX "_routines_v_latest_idx" ON "_routines_v" USING btree ("latest");
  CREATE INDEX "_routines_v_autosave_idx" ON "_routines_v" USING btree ("autosave");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_routines_fk" FOREIGN KEY ("routines_id") REFERENCES "public"."routines"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_routines_id_idx" ON "payload_locked_documents_rels" USING btree ("routines_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "routines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_routines_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_routines_fk";
  DROP TABLE "routines" CASCADE;
  DROP TABLE "_routines_v" CASCADE;

  DROP INDEX "payload_locked_documents_rels_routines_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "routines_id";
  DROP TYPE "public"."enum_routines_status";
  DROP TYPE "public"."enum__routines_v_version_status";`)
}
