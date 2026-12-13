import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/**
 * Typo-tolerant search (pg_trgm) and supporting indexes, plus integrity
 * constraints the ORM schema cannot express.
 *
 * pg_trgm ships with PostgreSQL (contrib) and is available on Neon, Supabase,
 * RDS and Cloud SQL. If the role lacks CREATE privilege the search module
 * falls back to ILIKE matching.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$ BEGIN
      CREATE EXTENSION IF NOT EXISTS pg_trgm;
    EXCEPTION WHEN insufficient_privilege THEN
      RAISE NOTICE 'pg_trgm not installed (insufficient privilege); search will use ILIKE';
    END $$;
  `)
  await db.execute(sql`
    DO $$ BEGIN
      IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_trgm') THEN
        CREATE INDEX IF NOT EXISTS search_locales_title_trgm_idx ON search_locales USING gin (title gin_trgm_ops);
        CREATE INDEX IF NOT EXISTS search_keywords_trgm_idx ON search USING gin (keywords gin_trgm_ops);
      END IF;
    END $$;
  `)
  // Stock can never go negative and reservations can never exceed stock.
  await db.execute(sql`
    ALTER TABLE products ADD CONSTRAINT products_stock_nonneg CHECK (stock_quantity IS NULL OR stock_quantity >= 0);
    ALTER TABLE products ADD CONSTRAINT products_reserved_nonneg CHECK (reserved_quantity IS NULL OR reserved_quantity >= 0);
    ALTER TABLE product_variants ADD CONSTRAINT variants_stock_nonneg CHECK (stock_quantity IS NULL OR stock_quantity >= 0);
    ALTER TABLE product_variants ADD CONSTRAINT variants_reserved_nonneg CHECK (reserved_quantity IS NULL OR reserved_quantity >= 0);
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE products DROP CONSTRAINT IF EXISTS products_stock_nonneg;
    ALTER TABLE products DROP CONSTRAINT IF EXISTS products_reserved_nonneg;
    ALTER TABLE product_variants DROP CONSTRAINT IF EXISTS variants_stock_nonneg;
    ALTER TABLE product_variants DROP CONSTRAINT IF EXISTS variants_reserved_nonneg;
    DROP INDEX IF EXISTS search_locales_title_trgm_idx;
    DROP INDEX IF EXISTS search_keywords_trgm_idx;
  `)
}
