#!/bin/bash

# Deploy ke Vercel via API
TOKEN="YOUR_VERCEL_TOKEN"
PROJECT_NAME="finance-tracker-app"

echo "🚀 Deploying Finance App ke Vercel via API..."
echo ""

# Create deployment
echo "📦 Creating deployment..."

# Get list of files
cd ~/finance-app

# Create file list JSON
FILES_JSON='['

# Add HTML files
for file in index-pro.html index-simple.html; do
    if [ -f "$file" ]; then
        CONTENT=$(base64 -w 0 "$file")
        FILES_JSON+="{\"file\":\"$file\",\"data\":\"$CONTENT\"},"
    fi
done

# Add CSS
if [ -f "css/style.css" ]; then
    CONTENT=$(base64 -w 0 "css/style.css")
    FILES_JSON+="{\"file\":\"css/style.css\",\"data\":\"$CONTENT\"},"
fi

# Add JS
if [ -f "js/app.js" ]; then
    CONTENT=$(base64 -w 0 "js/app.js")
    FILES_JSON+="{\"file\":\"js/app.js\",\"data\":\"$CONTENT\"},"
fi

# Remove trailing comma and close array
FILES_JSON="${FILES_JSON%,}]"

# Create deployment payload
PAYLOAD=$(cat <<EOF
{
  "name": "$PROJECT_NAME",
  "files": $FILES_JSON,
  "projectSettings": {
    "framework": null
  },
  "target": "production"
}
EOF
)

# Deploy
RESPONSE=$(curl -s -X POST "https://api.vercel.com/v13/deployments" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "$PAYLOAD")

echo "$RESPONSE"

# Extract URL
URL=$(echo "$RESPONSE" | grep -o '"url":"[^"]*"' | head -1 | cut -d'"' -f4)

if [ -n "$URL" ]; then
    echo ""
    echo "✅ Deploy berhasil!"
    echo "🌐 URL: https://$URL"
else
    echo ""
    echo "❌ Deploy gagal. Response:"
    echo "$RESPONSE"
fi
