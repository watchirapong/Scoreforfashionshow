# 🚀 Fashion Show Scoring System with ngrok

คู่มือการใช้งาน ngrok สำหรับแอปพลิเคชันระบบลงคะแนนแฟชั่นโชว์

## 📋 Prerequisites

1. **ngrok** - ติดตั้งแล้ว (ตรวจสอบด้วย `which ngrok`)
2. **Node.js** - เวอร์ชัน 18+
3. **npm** - สำหรับจัดการ dependencies

## 🚀 การใช้งาน

### วิธีที่ 1: ใช้สคริปต์อัตโนมัติ (แนะนำ)

```bash
# รันแอปพลิเคชันพร้อม ngrok
npm run dev:ngrok
```

สคริปต์จะ:
- เริ่ม Next.js development server
- รอให้ server พร้อมใช้งาน
- เริ่ม ngrok tunnel
- แสดง URL สำหรับแชร์

### วิธีที่ 2: รันแยกกัน

```bash
# Terminal 1: เริ่ม Next.js
npm run dev

# Terminal 2: เริ่ม ngrok
ngrok http 3000
```

## 🌐 การแชร์ URL

เมื่อ ngrok เริ่มต้นแล้ว คุณจะได้ URL แบบนี้:
```
https://abc123.ngrok-free.app
```

### การแชร์กับผู้ใช้:

1. **Host** - แชร์ URL ให้ผู้เข้าร่วม
2. **Participants** - เข้า URL ที่ได้รับจาก Host
3. **Real-time** - ทุกคนสามารถใช้งานพร้อมกันได้

## 🔧 การตั้งค่า

### CORS Headers
แอปพลิเคชันได้รับการตั้งค่า CORS headers แล้วเพื่อรองรับ ngrok:
- `Access-Control-Allow-Origin: *`
- `Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS`
- `Access-Control-Allow-Headers: Content-Type, Authorization`

### Image Domains
รองรับการโหลดรูปภาพจาก ngrok domains:
- `*.ngrok.io`
- `*.ngrok-free.app`

## 📱 การใช้งานบนมือถือ

ngrok URL สามารถเข้าถึงได้จากทุกอุปกรณ์:
- 📱 **มือถือ** - เปิดเบราว์เซอร์และเข้า URL
- 💻 **แท็บเล็ต** - ใช้งานได้เหมือนมือถือ
- 🖥️ **คอมพิวเตอร์** - ใช้งานได้ปกติ

## 🔒 ความปลอดภัย

### สำหรับการใช้งานจริง:
1. **ใช้ ngrok Pro** - สำหรับความปลอดภัยสูง
2. **ตั้งค่า Authentication** - เพิ่ม username/password
3. **ใช้ Custom Domain** - หากมี

### สำหรับการทดสอบ:
- ngrok Free เหมาะสำหรับการทดสอบและ demo

## 🛠️ การแก้ไขปัญหา

### ปัญหาที่พบบ่อย:

1. **Port 3000 ถูกใช้งาน**
   ```bash
   pkill -f "next dev"
   npm run dev:ngrok
   ```

2. **ngrok ไม่ทำงาน**
   ```bash
   ngrok version
   ngrok authtoken YOUR_TOKEN
   ```

3. **CORS Error**
   - ตรวจสอบว่า next.config.ts ถูกตั้งค่าแล้ว
   - รีสตาร์ท development server

## 📊 การใช้งาน

### Workflow:
1. **Host** สร้างห้องและเริ่มโชว์
2. **Participants** เข้าร่วมผ่าน ngrok URL
3. **Bulk Scoring** - กรอกคะแนนทุกคนพร้อมกัน
4. **Dashboard** - ดูผลคะแนนรวม
5. **Leaderboard** - ผลการแข่งขันสุดท้าย

### Features:
- ✅ **Real-time updates** - อัปเดตแบบเรียลไทม์
- ✅ **Local storage** - เก็บคะแนนไว้เมื่อ rejoin
- ✅ **Responsive design** - ใช้งานได้ทุกอุปกรณ์
- ✅ **Bulk scoring** - กรอกคะแนนทุกคนพร้อมกัน

## 🎯 Tips

1. **แชร์ URL อย่างระมัดระวัง** - ngrok URL สามารถเข้าถึงได้จากทุกที่
2. **ทดสอบก่อนใช้งานจริง** - ตรวจสอบการทำงานก่อนเริ่มโชว์
3. **เตรียม backup** - หาก ngrok มีปัญหา ให้ใช้ localhost เป็น backup

---

**พัฒนาโดย**: Wcpheal  
**เวอร์ชัน**: 1.0.0  
**อัปเดตล่าสุด**: 2024
