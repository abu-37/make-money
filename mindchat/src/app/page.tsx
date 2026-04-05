import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              在海外，<br />也能用母语获得专业心理支持
            </h1>
            <p className="text-xl md:text-2xl text-teal-100 mb-8">
              MindChat 连接海外华人与说中文的心理咨询师，打破语言障碍，让心理健康服务触手可及。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/therapists"
                className="bg-white text-teal-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-teal-50 transition text-center"
              >
                寻找咨询师
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition text-center"
              >
                了解更多
              </Link>
            </div>
          </div>
        </div>
        <div className="h-16 bg-slate-50 rounded-t-3xl"></div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              为什么选择 MindChat
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              我们了解海外华人的独特需求，为你找到最合适的心理支持
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🗣️</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                语言无障碍
              </h3>
              <p className="text-slate-600">
                所有咨询师都能说普通话或粤语，用你最熟悉的语言深入交流，无需担心表达障碍。
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                当地资源
              </h3>
              <p className="text-slate-600">
                咨询师分布在全球主要城市，熟悉当地文化和社会资源，提供更有针对性的支持。
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">✅</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                专业资质
              </h3>
              <p className="text-slate-600">
                所有咨询师均持有当地专业资质认证，确保你获得合规、专业的心理健康服务。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Therapists */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                优秀咨询师
              </h2>
              <p className="text-slate-600">
                严格筛选，只为给你最好的心理支持
              </p>
            </div>
            <Link
              href="/therapists"
              className="text-teal-600 font-semibold hover:text-teal-700 transition"
            >
              查看全部 →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "李婉清",
                city: "纽约",
                specialty: "焦虑 · 抑郁 · 职场压力",
                photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
              },
              {
                name: "张明辉",
                city: "伦敦",
                specialty: "亲密关系 · 家庭问题",
                photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
              },
              {
                name: "王思雨",
                city: "悉尼",
                specialty: "青少年心理 · 学业压力",
                photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
              },
            ].map((therapist, index) => (
              <Link
                key={index}
                href="/therapists"
                className="bg-slate-50 rounded-2xl p-6 hover:shadow-lg transition group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <Image
                    src={therapist.photo}
                    alt={therapist.name}
                    width={64}
                    height={64}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-slate-800 group-hover:text-teal-600 transition">
                      {therapist.name}
                    </h3>
                    <p className="text-slate-500 text-sm">{therapist.city}</p>
                  </div>
                </div>
                <p className="text-slate-600">{therapist.specialty}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              如何开始
            </h2>
            <p className="text-xl text-slate-600">
              三步轻松预约，开始你的心理支持之旅
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                浏览咨询师
              </h3>
              <p className="text-slate-600">
                根据城市、专业领域、语言选择，找到最适合你的咨询师
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                预约时间
              </h3>
              <p className="text-slate-600">
                查看咨询师的可预约时间，通过 Cal.com 一键预约咨询时段
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">
                开始咨询
              </h3>
              <p className="text-slate-600">
                通过视频或语音方式，与咨询师进行专业的心理健康咨询
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            准备好开始了吗？
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            迈出第一步，寻求专业帮助并不意味着软弱，而是勇敢的体现
          </p>
          <Link
            href="/therapists"
            className="inline-block bg-white text-teal-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-teal-50 transition"
          >
            立即预约咨询
          </Link>
        </div>
      </section>
    </div>
  );
}
