import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_resources_type" ADD VALUE 'raw';
  ALTER TYPE "public"."enum__resources_v_version_type" ADD VALUE 'raw';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "resources" ALTER COLUMN "type" SET DATA TYPE text;
  DROP TYPE "public"."enum_resources_type";
  CREATE TYPE "public"."enum_resources_type" AS ENUM('notes', 'questions', 'syllabus', 'spec_grid', 'past_paper', 'textbook', 'model_questions');
  ALTER TABLE "resources" ALTER COLUMN "type" SET DATA TYPE "public"."enum_resources_type" USING "type"::"public"."enum_resources_type";
  ALTER TABLE "_resources_v" ALTER COLUMN "version_type" SET DATA TYPE text;
  DROP TYPE "public"."enum__resources_v_version_type";
  CREATE TYPE "public"."enum__resources_v_version_type" AS ENUM('notes', 'questions', 'syllabus', 'spec_grid', 'past_paper', 'textbook', 'model_questions');
  ALTER TABLE "_resources_v" ALTER COLUMN "version_type" SET DATA TYPE "public"."enum__resources_v_version_type" USING "version_type"::"public"."enum__resources_v_version_type";`)
}
