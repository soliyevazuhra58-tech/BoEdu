import React from 'react';
import { Award, BookOpen, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ABOUT_IMAGE } from '../data/categoriesAndCourses';

export function AboutPage() {
  const { navigate, t } = useApp();

  return (
    <div className="bg-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold text-[#0F766E] mb-2">BoEdu · Learn. Practice. Achieve.</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#172B4D] mb-4">
            O‘zbekiston uchun zamonaviy, ochiq va bepul ta’lim ekotizimi
          </h1>
          <p className="text-base text-[#526071] leading-relaxed">
            BoEdu maktab o‘quvchilari, abituriyentlar, talabalar va mustaqil o‘rganuvchilarga bir joyda sifatli kurslar, 200+ darslar, 1000+ savollar bazasi, imtihonlar, tahlillar va tekshiriladigan sertifikatlarni taqdim etadi.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] mb-14 aspect-[16/7] bg-[#F5F7FA]">
          <img
            src={ABOUT_IMAGE}
            alt="BoEdu educational atrium"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border-t border-[#E2E8F0] pt-6">
            <BookOpen className="w-5 h-5 text-[#0F766E] mb-3" />
            <h2 className="text-lg font-semibold text-[#172B4D] mb-2">Sifatli bepul ta’lim</h2>
            <p className="text-sm text-[#526071] leading-relaxed">
              Joriy MVP versiyada barcha kurslar, batafsil darslar va 1000+ test savollari to‘liq bepul — oflayn rejimda ham ishlaydi.
            </p>
          </div>
          <div className="border-t border-[#E2E8F0] pt-6">
            <ShieldCheck className="w-5 h-5 text-[#0F766E] mb-3" />
            <h2 className="text-lg font-semibold text-[#172B4D] mb-2">Manbalar ochiqligi</h2>
            <p className="text-sm text-[#526071] leading-relaxed">
              Test bankining yarmi BoEdu tomonidan yaratilgan, qolgan qismi esa CC BY 4.0 litsenziyali ochiq ta’lim resurslaridan mualliflik ko‘rsatilgan holda moslashtirilgan.
            </p>
          </div>
          <div className="border-t border-[#E2E8F0] pt-6">
            <Award className="w-5 h-5 text-[#0F766E] mb-3" />
            <h2 className="text-lg font-semibold text-[#172B4D] mb-2">Haqiqiy natija</h2>
            <p className="text-sm text-[#526071] leading-relaxed">
              Sertifikatlar faqat kursning 100% darslari yakunlanganda beriladi va noyob ID hamda QR kod orqali ochiq tekshiriladi.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-3">
          <button
            onClick={() => navigate('/explore')}
            className="px-6 py-3 bg-[#172B4D] text-white text-sm font-semibold rounded-lg hover:bg-[#1E3A68] cursor-pointer"
          >
            {t('viewCourses')}
          </button>
          <button
            onClick={() => navigate('/test-bank')}
            className="px-6 py-3 border border-[#CBD5E1] text-[#172B4D] text-sm font-semibold rounded-lg hover:bg-[#F5F7FA] cursor-pointer"
          >
            {t('openTestBank')}
          </button>
        </div>
      </section>
    </div>
  );
}
