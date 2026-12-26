import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCategories1765400000001 implements MigrationInterface {
  name = 'CreateCategories1765400000001';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TYPE "category_type" AS ENUM ('income', 'expense')`);
    await queryRunner.query(`
      CREATE TABLE "categories" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL,
        "name" varchar(50) NOT NULL,
        "type" "category_type" NOT NULL,
        "icon" varchar(50),
        "color" varchar(7),
        "is_default" boolean NOT NULL DEFAULT false,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_categories_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_categories_user_name_type" UNIQUE ("user_id", "name", "type"),
        CONSTRAINT "FK_categories_user" FOREIGN KEY ("user_id")
          REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION
      )
    `);

    
    await queryRunner.query(`
      INSERT INTO "categories" ("user_id", "name", "type", "icon", "color", "is_default")
      SELECT u."id", d."name", d."type"::"category_type", d."icon", d."color", true
      FROM "users" u
      CROSS JOIN (VALUES
        ('Food', 'expense', 'restaurant', '#F97316'),
        ('Transport', 'expense', 'bus', '#3B82F6'),
        ('Bills', 'expense', 'receipt', '#EAB308'),
        ('Shopping', 'expense', 'cart', '#EC4899'),
        ('Health', 'expense', 'medkit', '#EF4444'),
        ('Education', 'expense', 'school', '#8B5CF6'),
        ('Other', 'expense', 'ellipsis-horizontal', '#6B7280'),
        ('Salary', 'income', 'cash', '#22C55E'),
        ('Other', 'income', 'ellipsis-horizontal', '#6B7280')
      ) AS d("name", "type", "icon", "color")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "categories"`);
    await queryRunner.query(`DROP TYPE "category_type"`);
  }
}
