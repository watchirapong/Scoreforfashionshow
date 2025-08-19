# Beauty Beyond Disaster - Fashion Show Scoring System

ระบบลงคะแนนแฟชั่นโชว์ "Beauty Beyond Disaster" ที่พัฒนาด้วย Next.js, TypeScript, และ Tailwind CSS

## 🎯 ฟีเจอร์หลัก

### Workflow การใช้งาน
1. **Lobby** - หน้าแรกสำหรับสร้าง Host และเริ่มโชว์
2. **Create Host** - สร้าง Host ใหม่พร้อม PIN Code
3. **Show** - ระบบลงคะแนนแบ่งเป็น 2 รอบ

### รอบที่ 1: การเดินแฟชั่น (คะแนนเต็ม 100)
#### 1. ด้านบุคลิกภาพ (50 คะแนน)
- **1.1 ท่าทางลักษณะการนำเสนอ** (20 คะแนน)
  - การเดิน, การยืน, การไหว้
- **1.2 การนำเสนอชุด** (20 คะแนน)
- **1.3 ความมั่นใจกล้าแสดงออก** (10 คะแนน)

#### 2. การแต่งกาย (50 คะแนน)
- **2.1 ความสอดคล้องกับธีม "Beauty Beyond Disaster"** (20 คะแนน)
- **2.2 สวยงาม/สร้างสรรค์/ประณีต** (20 คะแนน)
- **2.3 ชุดตรงตามแบบร่างที่ออกแบบ** (10 คะแนน)

### รอบที่ 2: การตอบคำถาม (คะแนนเต็ม 60)
- **1. น้ำเสียง จังหวะในการพูด** (20 คะแนน)
- **2. ตอบคำถามตรงประเด็น ความมั่นใจ** (20 คะแนน)
- **3. มีการยกตัวอย่างประกอบอย่างชัดเจนและนำไปใช้** (20 คะแนน)

### ระบบแสดงผล
- **Dashboard** - แสดงผลคะแนนแต่ละรอบพร้อมสถิติ
- **Leaderboard** - ตารางอันดับสุดท้ายรวมคะแนนทั้งสองรอบ (เต็ม 160 คะแนน)

## 🚀 การติดตั้งและใช้งาน

### Prerequisites
- Node.js 18+ 
- npm หรือ yarn

### การติดตั้ง
```bash
# Clone repository
git clone <repository-url>
cd Scoreforfashionshow

# Install dependencies
npm install

# Run development server
npm run dev
```

### การใช้งาน
1. เปิดเบราว์เซอร์ไปที่ `http://localhost:3000`
2. สร้าง Host ใหม่โดยกรอกชื่อและ PIN Code
3. เริ่มโชว์และทำการลงคะแนนตามลำดับ
4. ดูผลการแข่งขันใน Dashboard และ Leaderboard

## 🛠️ เทคโนโลยีที่ใช้

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **UI Components**: Custom components with responsive design

## 📁 โครงสร้างโปรเจค

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page (Lobby)
│   ├── show/              # Show management
│   │   └── page.tsx       # Show page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Round1Scoring.tsx  # Round 1 scoring form
│   ├── Round2Scoring.tsx  # Round 2 scoring form
│   ├── Dashboard.tsx      # Score dashboard
│   └── Leaderboard.tsx    # Final leaderboard
├── context/               # React Context
│   └── ShowContext.tsx    # Global state management
├── data/                  # Static data
│   └── contestants.ts     # Contestant list
└── types/                 # TypeScript types
    └── index.ts           # Type definitions
```

## 🎨 UI/UX Features

- **Responsive Design** - รองรับทุกขนาดหน้าจอ
- **Glass Morphism** - เอฟเฟกต์กระจกใสสวยงาม
- **Smooth Animations** - การเคลื่อนไหวที่นุ่มนวล
- **Interactive Sliders** - ตัวเลื่อนคะแนนที่ใช้งานง่าย
- **Real-time Updates** - อัปเดตคะแนนแบบเรียลไทม์
- **Beautiful Gradients** - ไล่สีสวยงาม

## 📊 ระบบคะแนน

### การคำนวณคะแนน
- **รอบที่ 1**: 100 คะแนน (บุคลิกภาพ 50 + การแต่งกาย 50)
- **รอบที่ 2**: 60 คะแนน (การตอบคำถาม)
- **คะแนนรวม**: 160 คะแนน

### การจัดอันดับ
- เรียงลำดับตามคะแนนรวมจากมากไปน้อย
- แสดง Top 3 พร้อมเหรียญรางวัล
- แสดงสถิติ (คะแนนสูงสุด, ต่ำสุด, เฉลี่ย)

## 🔧 การพัฒนา

### Scripts
```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint check
```

### การเพิ่มผู้เข้าแข่งขัน
แก้ไขไฟล์ `src/data/contestants.ts` เพื่อเพิ่มหรือแก้ไขรายชื่อผู้เข้าแข่งขัน

## 📱 การใช้งานบนมือถือ

แอปพลิเคชันได้รับการออกแบบให้ใช้งานได้ดีบนทุกอุปกรณ์:
- หน้าจอขนาดเล็ก (มือถือ)
- หน้าจอขนาดกลาง (แท็บเล็ต)
- หน้าจอขนาดใหญ่ (เดสก์ท็อป)

## 🎉 ฟีเจอร์พิเศษ

- **Auto-save**: บันทึกคะแนนอัตโนมัติ
- **Progress Tracking**: แสดงความคืบหน้าการลงคะแนน
- **Score Validation**: ตรวจสอบความถูกต้องของคะแนน
- **Beautiful Animations**: เอฟเฟกต์การเคลื่อนไหวสวยงาม
- **Winner Announcement**: ประกาศผู้ชนะเลิศอย่างสวยงาม

## 📄 License

MIT License - ใช้งานได้อย่างอิสระ

---

**พัฒนาโดย**: AI Assistant  
**เวอร์ชัน**: 1.0.0  
**อัปเดตล่าสุด**: 2024
