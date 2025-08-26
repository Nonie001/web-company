// Central mock content (projects, articles) with image URLs (Unsplash) for front-only usage.
// NOTE: Unsplash images are hotlinked for demo; replace with locally hosted or properly licensed assets before production.

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  year: number;
  cover: string;
  summary: string;
  fallbackCovers?: string[]; // additional image URLs to try if main fails
}

export interface ArticleItem {
  id: string;
  title: string;
  slug: string;
  date: string; // ISO
  cover: string;
  excerpt: string;
  tags: string[];
}

export const projects: ProjectItem[] = [
  {
    id: 'p1',
    title: 'อาคารสำนักงานโมเดิร์น 5 ชั้น',
    slug: 'office-tower-modern-5f',
    category: 'เชิงพาณิชย์',
    year: 2025,
    cover: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=60',
    summary: 'โครงสร้างคอนกรีตเสริมเหล็ก ออกแบบกระจก Low-E ลดความร้อน ประหยัดพลังงาน ระบบ MEP ครบวงจร.',
    fallbackCovers: [
      'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=800&q=55',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=55'
    ]
  },
  {
    id: 'p2',
    title: 'โกดังสินค้าโลจิสติกส์ 3,000 ตร.ม.',
    slug: 'logistics-warehouse-3000',
    category: 'อุตสาหกรรม',
    year: 2025,
    // Added ixlib and fallback images; some Unsplash endpoints need ixlib for consistent delivery
    cover: 'https://images.unsplash.com/photo-1581091870627-3a84301a41c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=65',
    summary: 'โกดังโครงสร้างเหล็กพอร์ทัล พร้อมพื้นคอนกรีตเสริมใยเหล็ก รองรับรถบรรทุกหนัก พัดลม HVLS.',
    fallbackCovers: [
      'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=800&q=55',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=55'
    ]
  },
  {
    id: 'p3',
    title: 'รีโนเวทบ้านสไตล์โมเดิร์นลอฟท์',
    slug: 'house-renovation-loft-style',
    category: 'ที่อยู่อาศัย',
    year: 2024,
    cover: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=60',
    summary: 'เปลี่ยนโครงสร้างบางส่วน เสริมคาน ปรับผัง เพิ่มช่องแสง วัสดุโทนคอนกรีตขัดมันและไม้ธรรมชาติ.',
    fallbackCovers: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=55'
    ]
  },
  {
    id: 'p4',
    title: 'ต่อเติมโชว์รูมรถยนต์',
    slug: 'car-showroom-extension',
    category: 'เชิงพาณิชย์',
    year: 2024,
    cover: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=60',
    summary: 'ขยายพื้นที่แสดงรถ ระบบไฟส่องสว่าง CRI สูง พื้น Epoxy กันฝุ่น พร้อมกระจกนิรภัยเต็มความสูง.',
    fallbackCovers: [
      'https://images.unsplash.com/photo-1504306667531-925d18e17de7?auto=format&fit=crop&w=800&q=55'
    ]
  }
];

export const articles: ArticleItem[] = [
  {
    id: 'a1',
    title: '5 เช็คลิสต์ก่อนเลือกผู้รับเหมาสร้างบ้าน',
    slug: 'checklist-choose-contractor',
    date: '2025-07-10',
    cover: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=800&q=60',
    excerpt: 'ป้องกันปัญหางบบานปลาย งานล่าช้า ตรวจสอบอะไรบ้างก่อนเซ็นสัญญากับผู้รับเหมา อ่านสรุปตรงนี้...',
    tags: ['ผู้รับเหมา','บ้าน','งบประมาณ']
  },
  {
    id: 'a2',
    title: 'โครงสร้างเหล็ก vs คอนกรีต เลือกแบบไหนดี?',
    slug: 'steel-vs-concrete',
    date: '2025-06-18',
    cover: 'https://images.unsplash.com/photo-1504306667531-925d18e17de7?auto=format&fit=crop&w=800&q=60',
    excerpt: 'เทียบข้อดีข้อเสียเชิงโครงสร้าง ความเร็ว ราคา การบำรุงรักษา และความยืดหยุ่นในการออกแบบ...',
    tags: ['โครงสร้าง','วิศวกรรม']
  },
  {
    id: 'a3',
    title: 'คุมงบรีโนเวทไม่ให้บานปลาย ทำอย่างไร',
    slug: 'control-renovation-budget',
    date: '2025-05-22',
    cover: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=60',
    excerpt: 'เทคนิควางลำดับงาน สำรองงบ เผื่อความเสี่ยง และตรวจงานเป็นเฟสอย่างมีระบบ...',
    tags: ['รีโนเวท','งบประมาณ']
  },
  {
    id: 'a4',
    title: 'เทคนิคเร่งงานก่อสร้างให้เสร็จตรงเวลา',
    slug: 'accelerate-construction-schedule',
    date: '2025-04-30',
    cover: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=800&q=60',
    excerpt: 'บริหารเวลาหน้างาน การวาง Schedule, Buffer, Critical Path และการประสานซัพพลายเออร์...',
    tags: ['บริหารโครงการ','เวลา']
  }
];
