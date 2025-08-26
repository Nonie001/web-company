import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ติดต่อเรา | บริษัทก่อสร้าง ABC",
  description: "ติดต่อบริษัทก่อสร้าง ABC เพื่อปรึกษาและขอใบเสนอราคาโครงการของคุณ",
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-bold mb-8">ติดต่อเรา</h1>
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold mb-4">ข้อมูลการติดต่อ</h2>
          <ul className="space-y-3 text-gray-700">
            <li><strong>ที่อยู่:</strong> 123 ถนนสุขุมวิท กรุงเทพฯ 10110</li>
            <li><strong>โทร:</strong> 02-123-4567</li>
            <li><strong>อีเมล:</strong> info@abcconstruction.com</li>
            <li><strong>เวลาทำการ:</strong> จันทร์ - ศุกร์ 08:00 - 17:00</li>
          </ul>
          <div className="mt-8">
            <h3 className="font-semibold mb-2">แผนที่ (ตัวอย่าง)</h3>
            <div className="h-48 bg-gray-200 flex items-center justify-center rounded-md text-gray-500 text-sm">
              MAP PLACEHOLDER
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">แบบฟอร์มติดต่อ</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">ชื่อของคุณ</label>
              <input type="text" className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="ระบุชื่อ" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">อีเมล</label>
              <input type="email" className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="example@mail.com" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">เบอร์โทร</label>
              <input type="tel" className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="080-123-4567" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">รายละเอียดโครงการ</label>
              <textarea className="w-full border rounded-md px-3 py-2 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="อธิบายประเภทงาน พื้นที่ งบประมาณคร่าวๆ"></textarea>
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-md shadow">
              ส่งข้อความ
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
