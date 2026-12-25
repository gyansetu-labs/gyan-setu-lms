import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "inquiries" ALTER COLUMN "role" SET DATA TYPE text;
  DROP TYPE "public"."enum_inquiries_role";
  CREATE TYPE "public"."enum_inquiries_role" AS ENUM('student', 'parent', 'school', 'teacher', 'other');
  ALTER TABLE "inquiries" ALTER COLUMN "role" SET DATA TYPE "public"."enum_inquiries_role" USING "role"::"public"."enum_inquiries_role";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "inquiries" ALTER COLUMN "role" SET DATA TYPE text;
  DROP TYPE "public"."enum_inquiries_role";
  CREATE TYPE "public"."enum_inquiries_role" AS ENUM('student', 'parent', 'teacher', 'other', 'school');
  ALTER TABLE "inquiries" ALTER COLUMN "role" SET DATA TYPE "public"."enum_inquiries_role" USING "role"::"public"."enum_inquiries_role";`)
}
