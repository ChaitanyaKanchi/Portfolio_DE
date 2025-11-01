#!/bin/bash

echo "🚀 Deploying Portfolio to Vercel..."
echo ""
echo "Step 1: Login to Vercel"
echo "This will open your browser for authentication"
vercel login

echo ""
echo "Step 2: Deploying to Vercel..."
vercel

echo ""
echo "Step 3: Deploying to Production..."
read -p "Deploy to production? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]
then
    vercel --prod
    echo ""
    echo "✅ Deployment complete! Your site is live!"
else
    echo "Preview deployment complete. Run 'vercel --prod' to deploy to production."
fi

