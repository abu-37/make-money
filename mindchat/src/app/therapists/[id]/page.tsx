import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { therapists, calcomBookingUrl } from "@/data/therapists";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return therapists.map((therapist) => ({
    id: therapist.id,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const therapist = therapists.find((t) => t.id === id);
  if (!therapist) return { title: "咨询师未找到" };
  return {
    title: `${therapist.name} - MindChat`,
    description: therapist.bio,
  };
}

export default async function TherapistDetailPage({ params }: Props) {
  const { id } = await params;
  const therapist = therapists.find((t) => t.id === id);

  if (!therapist) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/therapists"
            className="inline-flex items-center text-teal-100 hover:text-white mb-6 transition"
          >
            ← 返回咨询师列表
          </Link>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                <div className="text-center mb-6">
                  <Image
                    src={therapist.photo}
                    alt={therapist.name}
                    width={160}
                    height={160}
                    className="rounded-full object-cover mx-auto"
                  />
                  <h1 className="text-2xl font-bold text-slate-800 mt-4">
                    {therapist.name}
                  </h1>
                  <p className="text-slate-500 flex items-center justify-center gap-1 mt-2">
                    <span>📍</span> {therapist.city}
                  </p>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <span className="text-teal-600 font-semibold">
                      ⭐ {therapist.rating}
                    </span>
                    <span className="text-slate-400 text-sm">
                      ({therapist.reviewCount}条评价)
                    </span>
                  </div>
                </div>

                <a
                  href={calcomBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-teal-600 text-white text-center px-6 py-4 rounded-lg font-semibold text-lg hover:bg-teal-700 transition"
                >
                  预约咨询
                </a>

                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-sm text-slate-500 mb-2">可预约时间</p>
                    <p className="text-slate-700">{therapist.availability}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-2">从业年限</p>
                    <p className="text-slate-700">{therapist.yearsExperience}年</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100">
                  <p className="text-sm text-slate-500 mb-2">资质认证</p>
                  <p className="text-slate-700 text-sm">{therapist.credentials}</p>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-xl font-bold text-slate-800 mb-4">关于我</h2>
                <p className="text-slate-600 leading-relaxed">{therapist.bio}</p>
              </div>

              {/* Languages */}
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-xl font-bold text-slate-800 mb-4">语言</h2>
                <div className="flex flex-wrap gap-3">
                  {therapist.languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Specialties */}
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-xl font-bold text-slate-800 mb-4">专长领域</h2>
                <div className="flex flex-wrap gap-3">
                  {therapist.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="px-4 py-2 bg-teal-50 text-teal-700 rounded-lg font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Booking CTA */}
              <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-8 text-white">
                <h2 className="text-2xl font-bold mb-4">准备好开始了吗？</h2>
                <p className="text-teal-100 mb-6">
                  点击下方按钮，预约与{therapist.name}的咨询时间。
                  首次咨询通常持续50分钟。
                </p>
                <a
                  href={calcomBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-teal-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-teal-50 transition"
                >
                  立即预约
                </a>
              </div>

              {/* Disclaimer */}
              <div className="bg-slate-100 rounded-2xl p-6">
                <h3 className="font-semibold text-slate-700 mb-2">免责声明</h3>
                <p className="text-sm text-slate-600">
                  MindChat 平台仅为咨询师与来访者提供匹配服务。
                  平台不提供医疗建议，不提供紧急心理危机干预。
                  如遇紧急情况，请拨打当地紧急求助电话。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
