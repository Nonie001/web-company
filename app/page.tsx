import Link from "next/link";
import Image from "next/image";
import { projects as allProjects, articles as allArticles } from "../lib/content";

const services = [
  {
    title: "รับเหมาก่อสร้างครบวงจร",
    desc: "ตั้งแต่งานโครงสร้าง สถาปัตย์ งานระบบ ไฟฟ้า ประปา และงานภายใน",
  },
  {
    title: "ออกแบบ & เขียนแบบ",
    desc: "ออกแบบอาคาร บ้าน โกดัง โรงงาน โดยสถาปนิกและวิศวกรมืออาชีพ",
  },
  {
    title: "รีโนเวท & ต่อเติม",
    desc: "ปรับปรุงอาคารเก่า ต่อเติม ปรับฟังก์ชัน เพิ่มมูลค่าอสังหา",
  },
  {
    title: "ก่อสร้างเชิงพาณิชย์",
    desc: "อาคารสำนักงาน คลังสินค้า โชว์รูม และโครงการพาณิชย์",
  },
];

const sampleProjects = allProjects.slice(0,3);
const recentArticles = allArticles.slice(0,3);

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[linear-gradient(to_right,rgba(0,32,96,0.85),rgba(0,64,128,0.65)),url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=60')] bg-cover bg-center text-white">
        <div className="max-w-7xl mx-auto px-6 py-28 md:py-40">
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              บริษัทก่อสร้าง ABC
              <span className="block text-blue-200 text-2xl md:text-3xl mt-2">
                มืออาชีพด้านงานออกแบบและรับเหมาก่อสร้างครบวงจร
              </span>
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8">
              เราสร้างคุณภาพ ความปลอดภัย และความพึงพอใจในทุกโครงการ ด้วยทีมงานวิศวกรและสถาปนิกมากประสบการณ์
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-md shadow-lg transition"
              >
                ขอใบเสนอราคา
              </Link>
              <Link
                href="/portfolio"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3 rounded-md backdrop-blur border border-white/20 transition"
              >
                ดูผลงาน
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">บริการของเรา</h2>
            <p className="text-gray-600">
              ครอบคลุมทุกความต้องการด้านงานก่อสร้างและรีโนเวท
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <h3 className="font-semibold text-lg mb-2 text-blue-700">
                  {s.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 bg-gray-50" id="projects">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">ผลงานเด่น</h2>
              <p className="text-gray-600">บางส่วนของโครงการที่เราภาคภูมิใจ</p>
            </div>
            <Link
              href="/portfolio"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ดูทั้งหมด →
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {sampleProjects.map((p) => (
              <div key={p.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition group">
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={p.cover}
                    alt={p.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span className="absolute top-2 left-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-full tracking-wide">
                    {p.category}
                  </span>
                  <span className="absolute top-2 right-2 bg-white/80 text-gray-800 text-[10px] px-2 py-1 rounded-full">
                    {p.year}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-base leading-snug line-clamp-2">{p.title}</h3>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">{p.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-20 bg-white" id="articles">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">บทความล่าสุด</h2>
              <p className="text-gray-600">ความรู้และเทคนิคด้านงานก่อสร้าง</p>
            </div>
            <Link
              href="/articles"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              อ่านทั้งหมด →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {recentArticles.map(a => (
              <div key={a.id} className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition bg-white group">
                <div className="relative h-32 w-full overflow-hidden">
                  <Image
                    src={a.cover}
                    alt={a.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <span className="absolute bottom-1 left-2 text-[10px] text-white/90 bg-black/50 px-2 py-0.5 rounded">
                    {new Date(a.date).toLocaleDateString('th-TH',{ day:'2-digit', month:'short'})}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm leading-snug line-clamp-2 group-hover:text-blue-700">{a.title}</h3>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">{a.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            วางแผนโครงการใหม่อยู่หรือไม่?
          </h2>
          <p className="max-w-2xl mx-auto text-blue-100 mb-8">
            ให้เราช่วยประเมินงบประมาณ วางแผน และก่อสร้างอย่างมืออาชีพ
            ติดต่อทีมงานเพื่อขอคำปรึกษาฟรี
          </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-blue-700 font-semibold px-8 py-3 rounded-md shadow hover:bg-blue-50 transition"
            >
              ติดต่อเรา
            </Link>
        </div>
      </section>
    </>
  );
}
