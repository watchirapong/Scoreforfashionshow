#!/bin/bash

# สคริปต์สำหรับ deploy Fashion Show Scoring System บน Vercel

echo "🚀 Deploying Fashion Show Scoring System to Vercel..."

# ตรวจสอบว่า Vercel CLI ติดตั้งแล้วหรือไม่
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI is not installed. Installing now..."
    npm install -g vercel
fi

# ตรวจสอบว่า login แล้วหรือไม่
if ! vercel whoami &> /dev/null; then
    echo "🔐 Please login to Vercel..."
    vercel login
fi

# Build project
echo "🔨 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi

echo "✅ Build completed successfully!"

# Deploy to Vercel
echo "🌐 Deploying to Vercel..."
vercel --prod

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 Deployment completed successfully!"
    echo ""
    echo "📱 Your application is now live at:"
    echo "   - Production: https://your-project-name.vercel.app"
    echo ""
    echo "🔧 Useful commands:"
    echo "   - View deployments: vercel ls"
    echo "   - View logs: vercel logs"
    echo "   - Rollback: vercel rollback"
    echo "   - Update: git push origin main"
else
    echo "❌ Deployment failed. Please check the errors above."
    exit 1
fi
