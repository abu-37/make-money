"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { therapists, cities, specialties } from "@/data/therapists";

export default function TherapistsPage() {
  const [selectedCity, setSelectedCity] = useState("全部");
  const [selectedSpecialty, setSelectedSpecialty] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTherapists = therapists.filter((therapist) => {
    const matchesCity =
      selectedCity === "全部" || therapist.city === selectedCity;
    const matchesSpecialty =
      selectedSpecialty === "全部" ||
      therapist.specialties.includes(selectedSpecialty);
    const matchesSearch =
      searchQuery === "" ||
      therapist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      therapist.specialties.some((s) =>
        s.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCity && matchesSpecialty && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">寻找咨询师</h1>
          <p className="text-xl text-teal-100">
            找到最适合你的心理健康专业人士
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white shadow-sm py-6 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="搜索咨询师姓名或专长..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
              />
            </div>

            {/* City Filter */}
            <div className="flex-shrink-0">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none min-w-[140px]"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Specialty Filter */}
            <div className="flex-shrink-0">
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none min-w-[160px]"
              >
                {specialties.map((specialty) => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 text-slate-600">
            找到 {filteredTherapists.length} 位咨询师
          </div>
        </div>
      </section>

      {/* Therapist List */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredTherapists.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-slate-500 text-lg mb-4">
                没有找到符合条件的咨询师
              </p>
              <button
                onClick={() => {
                  setSelectedCity("全部");
                  setSelectedSpecialty("全部");
                  setSearchQuery("");
                }}
                className="text-teal-600 hover:text-teal-700 font-medium"
              >
                清除筛选条件
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTherapists.map((therapist) => (
                <Link
                  key={therapist.id}
                  href={`/therapists/${therapist.id}`}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden group"
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <Image
                        src={therapist.photo}
                        alt={therapist.name}
                        width={80}
                        height={80}
                        className="rounded-full object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <h3 className="text-xl font-semibold text-slate-800 group-hover:text-teal-600 transition truncate">
                          {therapist.name}
                        </h3>
                        <p className="text-slate-500 flex items-center gap-1 mt-1">
                          <span>📍</span> {therapist.city}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-teal-600 font-medium">
                            ⭐ {therapist.rating}
                          </span>
                          <span className="text-slate-400 text-sm">
                            ({therapist.reviewCount}条评价)
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Languages */}
                    <div className="mb-3">
                      <p className="text-sm text-slate-500 mb-1">语言</p>
                      <div className="flex flex-wrap gap-2">
                        {therapist.languages.map((lang) => (
                          <span
                            key={lang}
                            className="px-2 py-1 bg-slate-100 text-slate-600 text-sm rounded"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Specialties */}
                    <div className="mb-4">
                      <p className="text-sm text-slate-500 mb-1">专长</p>
                      <div className="flex flex-wrap gap-2">
                        {therapist.specialties.slice(0, 3).map((specialty) => (
                          <span
                            key={specialty}
                            className="px-2 py-1 bg-teal-50 text-teal-700 text-sm rounded"
                          >
                            {specialty}
                          </span>
                        ))}
                        {therapist.specialties.length > 3 && (
                          <span className="px-2 py-1 text-slate-500 text-sm">
                            +{therapist.specialties.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-slate-500 text-sm">
                        {therapist.yearsExperience}年经验
                      </span>
                      <span className="text-teal-600 font-medium group-hover:text-teal-700 transition">
                        查看详情 →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal-50 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-slate-800 mb-4">
            找不到合适的咨询师？
          </h3>
          <p className="text-slate-600 mb-6">
            告诉我们你的需求，我们会尽力为你匹配
          </p>
          <Link
            href="/contact"
            className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition"
          >
            联系我们
          </Link>
        </div>
      </section>
    </div>
  );
}
