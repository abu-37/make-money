import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">关于我们</h1>
          <p className="text-xl text-teal-100">
            了解 MindChat 的使命和价值观
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6">我们的使命</h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            MindChat 致力于消除海外华人寻求心理健康服务的障碍。
            我们相信，每个人都应该能够用自己的母语获得专业、温暖的心理支持。
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            许多海外华人在面对心理挑战时，因为语言障碍或文化差异而犹豫寻求帮助。
            我们希望通过搭建这座桥梁，让心理健康服务变得更加触手可及。
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">
            我们的价值观
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                专业可信
              </h3>
              <p className="text-slate-600 text-sm">
                所有咨询师均经过严格资质审核
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔒</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                隐私保护
              </h3>
              <p className="text-slate-600 text-sm">
                严格保护来访者隐私和信息安全
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">❤️</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                温暖关怀
              </h3>
              <p className="text-slate-600 text-sm">
                以理解和支持的态度对待每位来访者
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌍</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">
                文化理解
              </h3>
              <p className="text-slate-600 text-sm">
                深入理解海外华人的独特文化背景
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">咨询师团队</h2>
          <p className="text-lg text-slate-600 mb-8">
            我们的咨询师团队来自全球多个城市，每位都持有当地专业资质认证，
            并有丰富的跨文化心理咨询经验。
          </p>
          <Link
            href="/therapists"
            className="inline-block bg-teal-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-700 transition"
          >
            浏览咨询师列表
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-teal-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            有任何问题？
          </h2>
          <p className="text-lg text-slate-600 mb-6">
            我们随时欢迎你的咨询
          </p>
          <Link
            href="/contact"
            className="inline-block bg-teal-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-700 transition"
          >
            联系我们
          </Link>
        </div>
      </section>
    </div>
  );
}
