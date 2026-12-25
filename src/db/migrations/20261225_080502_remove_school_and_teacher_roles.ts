import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "inquiries" ALTER COLUMN "role" SET DATA TYPE text;
  UPDATE "inquiries" SET "role" = 'other' WHERE "role" IN ('school', 'teacher');
  DROP TYPE "public"."enum_inquiries_role";
  CREATE TYPE "public"."enum_inquiries_role" AS ENUM('student', 'parent', 'other');
  ALTER TABLE "inquiries" ALTER COLUMN "role" SET DATA TYPE "public"."enum_inquiries_role" USING "role"::"public"."enum_inquiries_role";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_inquiries_role" ADD VALUE 'school' BEFORE 'other';
  ALTER TYPE "public"."enum_inquiries_role" ADD VALUE 'teacher' BEFORE 'other';`)
}
