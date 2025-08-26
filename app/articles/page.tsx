import type { Metadata } from "next";
import SafeImage from "../components/SafeImage";
import { articles } from "../../lib/content";

export const metadata: Metadata = {
  title: "บทความ | บริษัทก่อสร้าง ABC",
  description: "สาระความรู้ด้านงานก่อสร้าง วัสดุ เทคนิคการสร้างบ้าน และการบริหารโครงการ",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("th-TH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ArticlesPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">บทความ</h1>
      <p className="text-gray-600 mb-10 max-w-2xl">รวมความรู้ ไอเดีย เทคนิค และการบริหารจัดการโครงการก่อสร้างสำหรับเจ้าของงานและผู้พัฒนา</p>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {articles.map(a => (
          <article key={a.id} className="group bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
            <div className="relative h-44 w-full overflow-hidden">
              <SafeImage
                src={a.cover}
                alt={a.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                fallbackSrc={[
                  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=50',
                  'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=800&q=50'
                ]}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <time className="absolute bottom-2 left-2 text-[11px] text-white/90 bg-black/50 px-2 py-1 rounded">
                {formatDate(a.date)}
              </time>
              <div className="absolute top-2 right-2 flex gap-1 flex-wrap justify-end max-w-[70%]">
                {a.tags.slice(0,2).map(t => (
                  <span key={t} className="bg-white/80 text-gray-700 text-[10px] px-2 py-0.5 rounded-full font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-5 flex flex-col gap-2 flex-1">
              <h2 className="font-semibold leading-snug text-base group-hover:text-blue-700 line-clamp-2">{a.title}</h2>
              <p className="text-sm text-gray-600 line-clamp-3 flex-1">{a.excerpt}</p>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-1">อ่านต่อ →</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
