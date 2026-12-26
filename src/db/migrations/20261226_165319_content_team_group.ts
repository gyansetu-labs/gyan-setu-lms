import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_team_members_group" ADD VALUE 'content';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "team_members" ALTER COLUMN "group" SET DATA TYPE text;
  ALTER TABLE "team_members" ALTER COLUMN "group" SET DEFAULT 'expert'::text;
  DROP TYPE "public"."enum_team_members_group";
  CREATE TYPE "public"."enum_team_members_group" AS ENUM('leadership', 'expert');
  ALTER TABLE "team_members" ALTER COLUMN "group" SET DEFAULT 'expert'::"public"."enum_team_members_group";
  ALTER TABLE "team_members" ALTER COLUMN "group" SET DATA TYPE "public"."enum_team_members_group" USING "group"::"public"."enum_team_members_group";`)
}
