"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    concern: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">联系我们</h1>
          <p className="text-xl text-teal-100">
            有任何问题或需要帮助？我们随时为你服务
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">
                  发送消息
                </h2>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-4xl">✅</span>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">
                      消息已发送！
                    </h3>
                    <p className="text-slate-600 mb-6">
                      我们会尽快回复你的咨询，通常在24小时内。
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          city: "",
                          concern: "",
                          message: "",
                        });
                      }}
                      className="text-teal-600 font-medium hover:text-teal-700"
                    >
                      发送另一条消息
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-slate-700 mb-2"
                        >
                          姓名 *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                          placeholder="请输入你的姓名"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-slate-700 mb-2"
                        >
                          邮箱 *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="city"
                          className="block text-sm font-medium text-slate-700 mb-2"
                        >
                          所在城市
                        </label>
                        <select
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                        >
                          <option value="">请选择城市</option>
                          <option value="纽约">纽约</option>
                          <option value="伦敦">伦敦</option>
                          <option value="悉尼">悉尼</option>
                          <option value="多伦多">多伦多</option>
                          <option value="旧金山">旧金山</option>
                          <option value="温哥华">温哥华</option>
                          <option value="其他">其他</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="concern"
                          className="block text-sm font-medium text-slate-700 mb-2"
                        >
                          咨询类型
                        </label>
                        <select
                          id="concern"
                          name="concern"
                          value={formData.concern}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                        >
                          <option value="">请选择</option>
                          <option value="预约咨询">预约咨询</option>
                          <option value="咨询师合作">咨询师合作</option>
                          <option value="技术问题">技术问题</option>
                          <option value="其他">其他</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-slate-700 mb-2"
                      >
                        留言内容 *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none resize-none"
                        placeholder="请详细描述你的问题或需求..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-teal-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-teal-700 transition disabled:bg-teal-400"
                    >
                      {loading ? "发送中..." : "发送消息"}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">
                  联系方式
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">📧</span>
                    <div>
                      <p className="text-sm text-slate-500">邮箱</p>
                      <p className="text-slate-700">contact@mindchat.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">
                  常见问题
                </h3>
                <ul className="space-y-3">
                  <li>
                    <p className="font-medium text-slate-700">如何预约咨询？</p>
                    <p className="text-sm text-slate-500 mt-1">
                      在咨询师详情页点击"预约咨询"按钮即可。
                    </p>
                  </li>
                  <li>
                    <p className="font-medium text-slate-700">咨询费用是多少？</p>
                    <p className="text-sm text-slate-500 mt-1">
                      费用由咨询师自行设定，具体金额在咨询师页面显示。
                    </p>
                  </li>
                  <li>
                    <p className="font-medium text-slate-700">
                      如何成为入驻咨询师？
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                      请通过上方表单联系我们。
                    </p>
                  </li>
                </ul>
              </div>

              <div className="bg-teal-50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">
                  🆘 紧急帮助
                </h3>
                <p className="text-sm text-slate-600 mb-2">
                  如果你正在经历心理健康危机，请立即寻求帮助：
                </p>
                <ul className="text-sm text-slate-600 space-y-1">
                  <li>• 中国大陆：心理援助热线 400-161-9995</li>
                  <li>• 美国：988 危机热线</li>
                  <li>• 英国：Samaritans 116 123</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
