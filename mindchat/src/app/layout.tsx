import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MindChat - 海外华人心理咨询平台",
  description: "帮助海外华人找到说中文的心理咨询师，打破语言障碍，获得专业心理支持",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
      <body className={`${inter.className} bg-slate-50 min-h-screen`}>
        {/* Navigation */}
        <nav className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center">
                <Link href="/" className="flex items-center gap-2">
                  <span className="text-2xl">🧠</span>
                  <span className="text-xl font-bold text-teal-700">MindChat</span>
                </Link>
              </div>
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/" className="text-slate-600 hover:text-teal-600 transition">
                  首页
                </Link>
                <Link href="/therapists" className="text-slate-600 hover:text-teal-600 transition">
                  咨询师
                </Link>
                <Link href="/about" className="text-slate-600 hover:text-teal-600 transition">
                  关于我们
                </Link>
                <Link href="/contact" className="text-slate-600 hover:text-teal-600 transition">
                  联系我们
                </Link>
                <Link
                  href="/therapists"
                  className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition"
                >
                  预约咨询
                </Link>
              </div>
              {/* Mobile menu button */}
              <div className="md:hidden">
                <Link href="/therapists" className="text-teal-600 font-medium">
                  预约
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="bg-slate-800 text-white py-12 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">🧠</span>
                  <span className="text-xl font-bold">MindChat</span>
                </div>
                <p className="text-slate-400">
                  帮助海外华人找到说中文的心理咨询师
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">快速链接</h3>
                <ul className="space-y-2 text-slate-400">
                  <li>
                    <Link href="/therapists" className="hover:text-white transition">
                      浏览咨询师
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-white transition">
                      关于我们
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-white transition">
                      联系我们
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">联系我们</h3>
                <p className="text-slate-400">contact@mindchat.com</p>
                <p className="text-slate-400 mt-2">为保护隐私，建议通过预约系统联系</p>
              </div>
            </div>
            <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
              <p>© 2026 MindChat. 平台不提供医疗建议，如有紧急情况请拨打当地急救电话。</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
