# เว็บไซต์บริษัทก่อสร้าง ABC (Front-only)

โปรเจ็กต์นี้เป็นเว็บไซต์นำเสนอ (Marketing / Corporate Site) สำหรับบริษัทก่อสร้าง พัฒนาโดย Next.js (App Router) + Tailwind CSS (ไม่มี backend logic / DB ตอนนี้ — เป็น Front-end ล้วนตามคำขอ "ใช้ front ทั้งโปรเจ็ค").

## โครงสร้างหน้า
| Path | คำอธิบาย |
|------|-----------|
| `/` | Landing Page: Hero, บริการ, ผลงานเด่น, บทความล่าสุด, CTA |
| `/about` | ข้อมูลบริษัท, วิสัยทัศน์, จุดเด่น |
| `/portfolio` | ตัวอย่างผลงาน (Static Mock) |
| `/articles` | รายการบทความ (Static Mock) |
| `/contact` | ฟอร์มติดต่อ (ยังไม่เชื่อม backend) |

## การเริ่มต้นใช้งาน
```bash
npm install
npm run dev
```
เปิด: http://localhost:3000

## การแก้ไข Content
- ปรับบริการ / ผลงาน / บทความ ในไฟล์ `app/page.tsx`
- เปลี่ยนข้อความเกี่ยวกับบริษัท: `app/about/page.tsx`
- เพิ่ม/ลบผลงาน: `app/portfolio/page.tsx`

## ต้องการเพิ่มฟอร์ม (Quick Quote / Front Prompt)
สร้าง component ใหม่ใน `app/components/` แล้วนำไปวางใน Hero หรือ Section อื่น (ปัจจุบันไม่มีฟอร์มเพราะสั่งใช้ front-only)

ตัวอย่างสเกลอัป (ภายหลัง):
1. เพิ่ม API route ใน `app/api/*` เพื่อส่งอีเมล (Resend / Nodemailer)
2. เชื่อม CMS (Contentful, Sanity, Strapi) แทน content แบบ hard-coded
3. เพิ่ม dynamic route เช่น `/articles/[slug]` หรือ `/portfolio/[slug]`
4. ใส่ Structured Data (JSON-LD) ใน `app/layout.tsx`
5. เปิด i18n รองรับหลายภาษา

## SEO พื้นฐานที่ทำแล้ว
- ตั้งค่า `metadata` ใน `app/layout.tsx`
- ใช้โครงสร้าง semantic sections

## แนะนำต่อ (ถ้าจะไปต่อจาก Front-only)
- เพิ่มระบบแบบฟอร์มจริง (Anti-spam: Honeypot / reCAPTCHA v3)
- Image optimization (ใช้ `<Image />` พร้อมเพิ่ม alt ภาษาไทยครบ)
- Lighthouse / Web Vitals audit

## License
ใช้เป็นโครงสำหรับปรับแต่งต่อได้อิสระ

