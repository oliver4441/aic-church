#!/bin/bash
export STITCH_API_KEY="AQ.Ab8RN6JU_FTN7YIzlqvRWIjU1Mu1hNi1PVfbsbcWKuCRB-FwPg"

# All screen IDs from the AIC project
SCREENS=(
  "0e66c79f3f244352b2ded0e2e04bddb3"
  "10212ec655b341e2ac86e28062e250b7"
  "2facf16383f144109ed91619a42ba376"
  "2fbe9f7bebe544acb3871749dec3adf1"
  "3c3a46c99af24bacb4dedbd1b78a2571"
  "4e9f22ba3eba466c9b1294c0f62310df"
  "526982df950e46309f0efbeb12c3beb9"
  "6cf1213828ef4db8b224bad339ef014b"
  "7425a26cc6a34a7e8d5a625bf236628a"
  "7b8cbd7c7ee94437bb03c87e05b12071"
  "7f5939085b244ed28e365ecc93bffb23"
  "82a4eb75f91d43b0a60efd2fa0737d87"
  "86fdcd73b5264a5b8242c93471961786"
  "b1783262cc5c4a24b4c2eb44ab951e18"
  "b1cffdefb05a4315a74930775c7dd444"
  "b23787fd2cb947a88075feaa923adbf8"
  "b4e840808bd64c6f91a613396e349447"
  "b960fba8837e4431b5465792169152e8"
  "bb0221be811f4306a6a91ae0b84d5385"
  "ef4f836a2ebe448d809d6dfb57e3fffd"
)

PROJECT_ID="11688645406931094357"
SCREEN_DIR="omix/screens"

echo "Pulling screens from AIC project..."
for i in "${!SCREENS[@]}"; do
  SCREEN_ID="${SCREENS[$i]}"
  echo "Pulling screen $((i+1))/${#SCREENS[@]}: $SCREEN_ID"
  
  RESULT=$(npx @_davideast/stitch-mcp tool get_screen_code -d "{\"projectId\": \"$PROJECT_ID\", \"screenId\": \"$SCREEN_ID\"}" 2>/dev/null)
  
  # Extract HTML content from JSON
  HTML=$(echo "$RESULT" | grep -oP '"htmlContent":\s*"\K[^"]*' | sed 's/\\n/\n/g' | sed 's/\\"/"/g' | sed 's/\\\\/\\/g')
  
  if [ -n "$HTML" ]; then
    echo "$HTML" > "$SCREEN_DIR/screen_${i}.html"
    echo "  Saved to $SCREEN_DIR/screen_${i}.html"
  else
    echo "  Failed to extract HTML for $SCREEN_ID"
  fi
  
  sleep 1
done

echo "Done! All screens saved to $SCREEN_DIR/"
