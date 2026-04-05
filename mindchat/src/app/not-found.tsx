import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-8xl mb-6">🔍</div>
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          页面未找到
        </h1>
        <p className="text-xl text-slate-600 mb-8">
          抱歉，你访问的页面不存在或已被移除
        </p>
        <Link
          href="/"
          className="inline-block bg-teal-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-700 transition"
        >
          返回首页
        </Link>
      </div>
    </div>
  );
}
