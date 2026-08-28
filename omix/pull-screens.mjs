#!/usr/bin/env node

import { execSync } from 'child_process';
import { writeFileSync, mkdirSync, existsSync } from 'fs';

const STITCH_API_KEY = process.env.STITCH_API_KEY || "AQ.Ab8RN6JU_FTN7YIzlqvRWIjU1Mu1hNi1PVfbsbcWKuCRB-FwPg";
const PROJECT_ID = "11688645406931094357";
const SCREEN_DIR = "omix/screens";

// All screen IDs from the AIC project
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

// Screen name mapping based on the project data
const SCREEN_NAMES = {
  "0e66c79f3f244352b2ded0e2e04bddb3": "pastor-dashboard",
  "10212ec655b341e2ac86e28062e250b7": "screen-2",
  "2facf16383f144109ed91619a42ba376": "screen-3",
  "2fbe9f7bebe544acb3871749dec3adf1": "screen-4",
  "3c3a46c99af24bacb4dedbd1b78a2571": "screen-5",
  "4e9f22ba3eba466c9b1294c0f62310df": "screen-6",
  "526982df950e46309f0efbeb12c3beb9": "screen-7",
  "6cf1213828ef4db8b224bad339ef014b": "screen-8",
  "7425a26cc6a34a7e8d5a625bf236628a": "screen-9",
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

async function pullScreen(screenId, index) {
  const command = `STITCH_API_KEY="${STITCH_API_KEY}" npx @_davideast/stitch-mcp tool get_screen_code -d '{"projectId": "${PROJECT_ID}", "screenId": "${screenId}"}'`;
  
  try {
    const result = execSync(command, { 
      encoding: 'utf-8',
      timeout: 60000,
      stdio: ['pipe', 'pipe', 'pipe']
    });
    
    // Parse JSON response
    const jsonMatch = result.match(/\{[\s\S]*"htmlContent"[\s\S]*\}/);
    if (jsonMatch) {
      const data = JSON.parse(jsonMatch[0]);
      return data.htmlContent;
    }
    return null;
  } catch (error) {
    console.error(`  Error pulling screen ${screenId}:`, error.message);
    return null;
  }
}

async function main() {
  console.log("🏛️  AIC Church App - Pulling Prototype from Stitch");
  console.log("=".repeat(60));
  console.log(`Project ID: ${PROJECT_ID}`);
  console.log(`Screens to pull: ${SCREENS.length}`);
  console.log("=".repeat(60));
  
  // Create output directory
  if (!existsSync(SCREEN_DIR)) {
    mkdirSync(SCREEN_DIR, { recursive: true });
  }
  
  const results = [];
  
  for (let i = 0; i < SCREENS.length; i++) {
    const screenId = SCREENS[i];
    const screenName = SCREEN_NAMES[screenId] || `screen-${i + 1}`;
    
    console.log(`\n[${i + 1}/${SCREENS.length}] Pulling: ${screenName}`);
    console.log(`  ID: ${screenId}`);
    
    const html = await pullScreen(screenId, i);
    
    if (html) {
      const filename = `${screenName}.html`;
      const filepath = `${SCREEN_DIR}/${filename}`;
      writeFileSync(filepath, html);
      console.log(`  ✅ Saved to ${filepath}`);
      results.push({ screenId, screenName, filename, success: true });
    } else {
      console.log(`  ❌ Failed to pull screen`);
      results.push({ screenId, screenName, success: false });
    }
    
    // Small delay between requests
    if (i < SCREENS.length - 1) {
      await new Promise(r => setTimeout(r, 1000));
    }
  }
  
  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("📊 PULL SUMMARY");
  console.log("=".repeat(60));
  
  const successful = results.filter(r => r.success);
  const failed = results.filter(r => !r.success);
  
  console.log(`✅ Successfully pulled: ${successful.length}/${SCREENS.length}`);
  console.log(`❌ Failed: ${failed.length}`);
  
  if (successful.length > 0) {
    console.log("\n📁 Pulled screens:");
    successful.forEach(r => {
      console.log(`   - ${r.screenName}.html`);
    });
  }
  
  if (failed.length > 0) {
    console.log("\n⚠️  Failed screens:");
    failed.forEach(r => {
      console.log(`   - ${r.screenName} (${r.screenId})`);
    });
  }
  
  console.log("\n" + "=".repeat(60));
  console.log("🚀 Next steps:");
  console.log("   1. Open the screens in a browser to preview");
  console.log("   2. Use the design tokens from the project");
  console.log("   3. Build the church app from these prototypes");
  console.log("=".repeat(60));
}

main().catch(console.error);
