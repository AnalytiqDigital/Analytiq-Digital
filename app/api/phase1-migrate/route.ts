import { timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import postgres from 'postgres';

export const runtime = 'nodejs';

function hasValidToken(request: NextRequest) {
  const configuredToken = process.env.PHASE1_MIGRATION_TOKEN;
  const suppliedToken = request.headers.get('x-migration-token');
  if (!configuredToken || !suppliedToken) return false;

  const configured = Buffer.from(configuredToken);
  const supplied = Buffer.from(suppliedToken);
  return configured.length === supplied.length && timingSafeEqual(configured, supplied);
}

export async function POST(request: NextRequest) {
  if (!hasValidToken(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return NextResponse.json({ error: 'DATABASE_URL is unavailable' }, { status: 500 });
  }

  const sql = postgres(databaseUrl, { ssl: 'require', connect_timeout: 10 });

  try {
    const result = await sql.begin(async (tx) => {
      await tx`CREATE TABLE IF NOT EXISTS portfolio_items_phase1_backup_20261227 (LIKE portfolio_items INCLUDING ALL)`;
      await tx`TRUNCATE TABLE portfolio_items_phase1_backup_20261227`;
      await tx`INSERT INTO portfolio_items_phase1_backup_20261227 SELECT * FROM portfolio_items`;

      await tx`DELETE FROM portfolio_items WHERE slug = ${'Custom- Coporate- Website'}`;
      await tx`
        UPDATE portfolio_items
        SET
          slug = ${'analytiq-erp'},
          title = ${'AnalytIQ ERP'},
          description = ${'AnalytIQ ERP is our in-house, cloud-based business management software, carefully crafted for Nigerian SMEs.'}
        WHERE slug = ${'Naija-Erp'}
      `;
      await tx`
        UPDATE portfolio_items
        SET
          slug = ${'garage-management-system'},
          title = ${'Garage Management System'},
          description = ${'A garage management system deployed for a client in the UK that manages the entire auto garage workflow.'}
        WHERE slug = ${'Garage- management- System'}
      `;
      await tx`
        UPDATE portfolio_items
        SET description = ${'An automated officers\' courses nomination management system developed for the Nigerian Army to eliminate manual records and errors.'}
        WHERE slug = ${'school-management-portal'}
      `;

      const [legacyRows, canonicalRows, backupRows] = await Promise.all([
        tx`
          SELECT COUNT(*)::int AS count
          FROM portfolio_items
          WHERE slug IN (${'Custom- Coporate- Website'}, ${'Naija-Erp'}, ${'Garage- management- System'})
        `,
        tx`
          SELECT COUNT(*)::int AS count
          FROM portfolio_items
          WHERE slug IN (${'custom-corporate-website'}, ${'analytiq-erp'}, ${'garage-management-system'}, ${'school-management-portal'})
        `,
        tx`SELECT COUNT(*)::int AS count FROM portfolio_items_phase1_backup_20261227`,
      ]);

      return {
        legacyRowsRemaining: legacyRows[0].count,
        canonicalRows: canonicalRows[0].count,
        backupRows: backupRows[0].count,
      };
    });

    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Migration failed' },
      { status: 500 },
    );
  } finally {
    await sql.end();
  }
}
