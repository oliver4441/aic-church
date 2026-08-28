#!/usr/bin/env node

import { writeFileSync, mkdirSync, existsSync } from 'fs';

const STITCH_API_KEY = "AQ.Ab8RN6JU_FTN7YIzlqvRWIjU1Mu1hNi1PVfbsbcWKuCRB-FwPg";
const PROJECT_ID = "11688645406931094357";
const SCREEN_DIR = "omix/screens";

const SCREENS = [
  "0e66c79f3f244352b2ded0e2e04bddb3",
  "10212ec655b341e2ac86e28062e250b7",
  "2facf16383f144109ed91619a42ba376",
  "2fbe9f7bebe544acb3871749dec3adf1",
  "3c3a46c99af24bacb4dedbd1b78a2571",
  "4e9f22ba3eba466c9b1294c0f62310df",
  "526982df950e46309f0efbeb12c3beb9",
  "6cf1213828ef4db8b224bad339ef014b",
  "7425a26cc6a34a7e8d5a625bf236628a",
  "7b8cbd7c7ee94437bb03c87e05b12071",
  "7f5939085b244ed28e365ecc93bffb23",
  "82a4eb75f91d43b0a60efd2fa0737d87",
  "86fdcd73b5264a5b8242c93471961786",
  "b1783262cc5c4a24b4c2eb44ab951e18",
  "b1cffdefb05a4315a74930775c7dd444",
  "b23787fd2cb947a88075feaa923adbf8",
  "b4e840808bd64c6f91a613396e349447",
  "b960fba8837e4431b5465792169152e8",
  "bb0221be811f4306a6a91ae0b84d5385",
  "ef4f836a2ebe448d809d6dfb57e3fffd"
];

const SCREEN_NAMES = {
  "0e66c79f3f244352b2ded0e2e04bddb3": "pastor-dashboard",
  "10212ec655b341e2ac86e28062e250b7": "screen-02",
  "2facf16383f144109ed91619a42ba376": "screen-03",
  "2fbe9f7bebe544acb3871749dec3adf1": "screen-04",
  "3c3a46c99af24bacb4dedbd1b78a2571": "screen-05",
  "4e9f22ba3eba466c9b1294c0f62310df": "screen-06",
  "526982df950e46309f0efbeb12c3beb9": "screen-07",
  "6cf1213828ef4db8b224bad339ef014b": "screen-08",
  "7425a26cc6a34a7e8d5a625bf236628a": "screen-09",
  "7b8cbd7c7ee94437bb03c87e05b12071": "screen-10",
  "7f5939085b244ed28e365ecc93bffb23": "screen-11",
  "82a4eb75f91d43b0a60efd2fa0737d87": "screen-12",
  "86fdcd73b5264a5b8242c93471961786": "screen-13",
  "b1783262cc5c4a24b4c2eb44ab951e18": "screen-14",
  "b1cffdefb05a4315a74930775c7dd444": "screen-15",
  "b23787fd2cb947a88075feaa923adbf8": "screen-16",
  "b4e840808bd64c6f91a613396e349447": "screen-17",
  "b960fba8837e4431b5465792169152e8": "screen-18",
  "bb0221be811f4306a6a91ae0b84d5385": "screen-19",
  "ef4f836a2ebe448d809d6dfb57e3fffd": "screen-20"
};

async function getScreen(screenId) {
  const metaUrl = `https://stitch.googleapis.com/v1/projects/${PROJECT_ID}/screens/${screenId}`;
  const metaRes = await fetch(metaUrl, {
    headers: { "X-Goog-Api-Key": STITCH_API_KEY }
  });
  if (!metaRes.ok) {
    throw new Error(`meta fetch failed: ${metaRes.status}`);
  }
  const meta = await metaRes.json();
  const title = meta.title || SCREEN_NAMES[screenId];
  const htmlUrl = meta.htmlCode?.downloadUrl;
  if (!htmlUrl) throw new Error("no htmlCode.downloadUrl");

  const htmlRes = await fetch(htmlUrl);
  if (!htmlRes.ok) throw new Error(`html fetch failed: ${htmlRes.status}`);
  const html = await htmlRes.text();

  return { title, html, theme: meta.theme, designSystem: meta.designSystem };
}

async function main() {
  console.log("AIC Church - Pulling screens from Stitch");
  console.log("=".repeat(50));

  if (!existsSync(SCREEN_DIR)) mkdirSync(SCREEN_DIR, { recursive: true });

  const summary = [];
  for (let i = 0; i < SCREENS.length; i++) {
    const id = SCREENS[i];
    const fallback = SCREEN_NAMES[id];
    process.stdout.write(`[${String(i + 1).padStart(2)}/${SCREENS.length}] ${id} ... `);
    try {
      const { title, html, theme } = await getScreen(id);
      const slug = (title || fallback).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const filename = `${slug}.html`;
      writeFileSync(`${SCREEN_DIR}/${filename}`, html);

      const themeFile = `${SCREEN_DIR}/${slug}.theme.json`;
      writeFileSync(themeFile, JSON.stringify({
        title,
        theme,
        primary: theme?.customColor || null
      }, null, 2));

      console.log(`OK -> ${filename}  (${title})`);
      summary.push({ id, slug, title, ok: true });
    } catch (err) {
      console.log(`FAIL (${err.message})`);
      summary.push({ id, slug: fallback, ok: false, error: err.message });
    }
  }

  writeFileSync(`${SCREEN_DIR}/_index.json`, JSON.stringify(summary, null, 2));
  const ok = summary.filter(s => s.ok).length;
  console.log("=".repeat(50));
  console.log(`Done: ${ok}/${SCREENS.length} screens saved to ${SCREEN_DIR}/`);
}

main().catch(e => { console.error(e); process.exit(1); });
