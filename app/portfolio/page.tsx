import type { Metadata } from "next";
import SafeImage from "../components/SafeImage";
import { projects } from "../../lib/content";

export const metadata: Metadata = {
  title: "ผลงาน | บริษัทก่อสร้าง ABC",
  description: "ตัวอย่างผลงานการก่อสร้าง โครงการสำเร็จ และโปรเจคเด่นของเรา",
};

export default function PortfolioPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">ผลงานของเรา</h1>
      <p className="text-gray-600 mb-10 max-w-2xl">
        ตัวอย่างโครงการที่แสดงถึงความเชี่ยวชาญด้านการออกแบบ วางแผน ควบคุมคุณภาพ และส่งมอบตรงเวลา
      </p>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(p => (
          <div key={p.id} className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col">
            <div className="relative h-48 w-full overflow-hidden">
              <SafeImage
                src={p.cover}
                alt={p.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority={false}
                fallbackSrc={p.fallbackCovers}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <span className="absolute top-2 left-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-full tracking-wide">
                {p.category}
              </span>
              <span className="absolute top-2 right-2 bg-white/80 text-gray-800 text-[10px] px-2 py-1 rounded-full">
                {p.year}
              </span>
            </div>
            <div className="p-5 flex flex-col gap-2 flex-1">
              <h2 className="font-semibold text-base leading-snug line-clamp-2">{p.title}</h2>
              <p className="text-xs text-gray-600 line-clamp-3 flex-1">{p.summary}</p>
              <div className="pt-2">
                <button className="text-blue-600 text-sm font-medium hover:text-blue-800">ดูรายละเอียด →</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
