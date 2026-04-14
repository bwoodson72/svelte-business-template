/**
 * Seed Importer — Peak Comfort HVAC
 *
 * Imports all seed documents into your Sanity project.
 *
 * Usage:
 *   pnpm --filter @template/sanity seed
 *
 * Requirements:
 *   Set these env vars (or add to packages/sanity/.env):
 *     SANITY_PROJECT_ID   — your project ID (from sanity.io/manage)
 *     SANITY_DATASET      — dataset name (default: production)
 *     SANITY_TOKEN        — token with Editor or Deploy Studio permissions
 *
 * What it does:
 *   - Creates or replaces every document in seedDocuments via createOrReplace
 *   - Publishes each document so it's live (not just a draft)
 *   - Prints a summary on completion
 *
 * Safety:
 *   createOrReplace is idempotent — safe to run multiple times.
 *   Existing published documents with matching IDs will be overwritten.
 */

import { createClient } from '@sanity/client';
import { config } from 'dotenv';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { seedDocuments } from './seed-data.js';

// Load .env from packages/sanity/.env (relative to this file)
const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(__dirname, '../.env') });

// ── Sanity client ─────────────────────────────────────────────────────

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET ?? 'production';
const token = process.env.SANITY_TOKEN;

if (!projectId) {
	console.error('\n[seed] ERROR: SANITY_PROJECT_ID is not set.');
	console.error('  Create packages/sanity/.env with:');
	console.error('    SANITY_PROJECT_ID=your-project-id');
	console.error('    SANITY_DATASET=production');
	console.error('    SANITY_TOKEN=your-token\n');
	process.exit(1);
}

if (!token) {
	console.error('\n[seed] ERROR: SANITY_TOKEN is not set.');
	console.error('  Generate a token at https://sanity.io/manage → API → Tokens');
	console.error('  The token needs "Editor" or "Deploy Studio" permissions.\n');
	process.exit(1);
}

const client = createClient({
	projectId,
	dataset,
	token,
	apiVersion: '2024-01-01',
	useCdn: false
});

// ── Import ────────────────────────────────────────────────────────────

async function run() {
	console.log(`\n[seed] Importing ${seedDocuments.length} documents`);
	console.log(`[seed] Target: ${projectId} / ${dataset}\n`);

	let created = 0;
	let failed = 0;
	const errors: string[] = [];

	for (const doc of seedDocuments) {
		try {
			// createOrReplace writes the document (as a draft if it has a draft ID,
			// or as a published document for IDs without the "drafts." prefix).
			await client.createOrReplace(doc);
			console.log(`  ✓  ${doc._type.padEnd(22)} ${doc._id}`);
			created++;
		} catch (err) {
			const msg = err instanceof Error ? err.message : String(err);
			console.error(`  ✗  ${doc._type.padEnd(22)} ${doc._id} — ${msg}`);
			errors.push(`${doc._id}: ${msg}`);
			failed++;
		}
	}

	console.log('\n─────────────────────────────────────────────');
	console.log(`[seed] Done — ${created} created, ${failed} failed`);

	if (errors.length) {
		console.error('\nFailed documents:');
		errors.forEach((e) => console.error(`  • ${e}`));
		process.exit(1);
	}

	console.log('[seed] All documents published successfully.\n');
}

run().catch((err) => {
	console.error('[seed] Unexpected error:', err);
	process.exit(1);
});
