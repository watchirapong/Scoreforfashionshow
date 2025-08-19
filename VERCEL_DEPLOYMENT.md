# 🚀 Fashion Show Scoring System - Vercel Deployment

คู่มือการ deploy แอปพลิเคชันระบบลงคะแนนแฟชั่นโชว์บน Vercel

## 📋 Prerequisites

### Requirements:
- **GitHub Account** - สำหรับเก็บ source code
- **Vercel Account** - สมัครที่ [vercel.com](https://vercel.com)
- **Node.js** - เวอร์ชัน 18+ (สำหรับ local development)

## 🚀 การติดตั้ง

### 1. เตรียม Source Code

```bash
# Clone repository (ถ้ายังไม่มี)
git clone https://github.com/your-username/score-for-fashion-show.git
cd score-for-fashion-show

# หรือสร้าง repository ใหม่
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/score-for-fashion-show.git
git push -u origin main
```

### 2. Deploy บน Vercel

#### วิธีที่ 1: ใช้ Vercel CLI (แนะนำ)

```bash
# ติดตั้ง Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# หรือ deploy to production
vercel --prod
```

#### วิธีที่ 2: ใช้ Vercel Dashboard

1. ไปที่ [vercel.com](https://vercel.com)
2. คลิก "New Project"
3. Import repository จาก GitHub
4. ตั้งค่า project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
5. คลิก "Deploy"

### 3. ตั้งค่า Environment Variables

ใน Vercel Dashboard:
1. ไปที่ Project Settings
2. คลิก "Environment Variables"
3. เพิ่ม variables:
   ```
   NODE_ENV=production
   CUSTOM_KEY=your-secret-key
   ```

## 🌐 การเข้าถึง

### Production URL:
- **https://your-project-name.vercel.app**
- **https://your-custom-domain.com** (ถ้ามี custom domain)

### Preview URLs:
- **https://your-project-name-git-branch.vercel.app** (สำหรับแต่ละ branch)

## 🔧 การตั้งค่าเพิ่มเติม

### 1. Custom Domain

1. ไปที่ Project Settings > Domains
2. เพิ่ม custom domain
3. ตั้งค่า DNS records ตามที่ Vercel แนะนำ

### 2. Environment Variables

```bash
# Local development
vercel env add NODE_ENV
vercel env add CUSTOM_KEY

# Production
vercel env add NODE_ENV production
vercel env add CUSTOM_KEY production
```

### 3. Build Settings

ใน `vercel.json`:
```json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "functions": {
    "src/app/**/*.tsx": {
      "maxDuration": 30
    }
  }
}
```

## 📊 การจัดการ

### ดู Deployments:
```bash
# ดู deployments ทั้งหมด
vercel ls

# ดู deployment เฉพาะ
vercel inspect [deployment-url]
```

### Rollback:
```bash
# Rollback ไป deployment ก่อนหน้า
vercel rollback [deployment-url]
```

### View Logs:
```bash
# ดู logs
vercel logs [deployment-url]
```

## 🔄 การ Update

### Automatic Deployments:
- ทุกครั้งที่ push ไป GitHub จะ auto-deploy
- Preview deployments สำหรับทุก branch
- Production deployment สำหรับ main branch

### Manual Deploy:
```bash
# Deploy ใหม่
vercel --prod

# หรือจาก GitHub
git push origin main
```

## 📱 การใช้งานบนมือถือ

### 1. เข้าถึงผ่าน Vercel URL:
- เปิดเบราว์เซอร์บนมือถือ
- เข้า `https://your-project-name.vercel.app`
- ใช้งานได้เหมือนบนคอมพิวเตอร์

### 2. เข้าถึงผ่าน Custom Domain:
- เปิดเบราว์เซอร์บนมือถือ
- เข้า `https://your-custom-domain.com`
- ใช้งานได้เหมือนบนคอมพิวเตอร์

## 🎯 Performance Features

### Vercel Optimizations:
- ✅ **Edge Network** - CDN ทั่วโลก
- ✅ **Automatic HTTPS** - SSL certificate อัตโนมัติ
- ✅ **Image Optimization** - Next.js Image component
- ✅ **Code Splitting** - อัตโนมัติ
- ✅ **Caching** - อัตโนมัติ

### Performance Monitoring:
- **Analytics** - ดู traffic และ performance
- **Speed Insights** - วัดความเร็ว
- **Core Web Vitals** - วัด UX metrics

## 🔒 ความปลอดภัย

### Vercel Security:
- ✅ **HTTPS** - อัตโนมัติ
- ✅ **DDoS Protection** - อัตโนมัติ
- ✅ **Security Headers** - ตั้งค่าใน vercel.json
- ✅ **Environment Variables** - เข้ารหัส

### Best Practices:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        }
      ]
    }
  ]
}
```

## 🛠️ การแก้ไขปัญหา

### 1. Build Failures
```bash
# ตรวจสอบ build logs
vercel logs [deployment-url]

# Test build locally
npm run build
```

### 2. Environment Variables
```bash
# ตรวจสอบ environment variables
vercel env ls

# เพิ่ม environment variable
vercel env add VARIABLE_NAME
```

### 3. Domain Issues
```bash
# ตรวจสอบ domain status
vercel domains ls

# เพิ่ม domain
vercel domains add your-domain.com
```

## 📈 Analytics และ Monitoring

### Vercel Analytics:
1. ไปที่ Project Dashboard
2. คลิก "Analytics"
3. ดูข้อมูล:
   - **Page Views**
   - **Unique Visitors**
   - **Top Pages**
   - **Geographic Data**

### Speed Insights:
1. ไปที่ Project Dashboard
2. คลิก "Speed Insights"
3. ดู metrics:
   - **LCP** (Largest Contentful Paint)
   - **FID** (First Input Delay)
   - **CLS** (Cumulative Layout Shift)

## 🔄 Backup และ Recovery

### Git Backup:
```bash
# Backup code
git push origin main

# Restore from backup
git checkout [commit-hash]
vercel --prod
```

### Environment Variables:
```bash
# Export environment variables
vercel env pull .env.local

# Import environment variables
vercel env push
```

## 💰 Pricing

### Vercel Free Tier:
- ✅ **Unlimited Personal Projects**
- ✅ **100GB Bandwidth/month**
- ✅ **100GB Storage**
- ✅ **Automatic HTTPS**
- ✅ **Custom Domains**

### Vercel Pro ($20/month):
- ✅ **Unlimited Team Projects**
- ✅ **1TB Bandwidth/month**
- ✅ **1TB Storage**
- ✅ **Password Protection**
- ✅ **Advanced Analytics**

## 🎯 Tips

1. **ใช้ Preview Deployments** - ทดสอบก่อน deploy production
2. **ตั้งค่า Environment Variables** - เก็บ secrets อย่างปลอดภัย
3. **ใช้ Custom Domains** - สำหรับ branding
4. **Monitor Performance** - ใช้ Vercel Analytics
5. **Set up Alerts** - สำหรับ build failures

---

**พัฒนาโดย**: Wcpheal  
**เวอร์ชัน**: 1.0.0  
**อัปเดตล่าสุด**: 2024
