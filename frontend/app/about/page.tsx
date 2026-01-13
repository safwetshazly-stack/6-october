"use client"

import Navigation from "@/components/Navigation"
import Footer from "@/components/Footer"
import { motion } from "framer-motion"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold mb-8">عن المشروع</h1>

            <div className="space-y-6 text-lg leading-relaxed">
              <p>
                مشروع "لولاهم لما كان اليوم مثل اليوم" هو منصة تفاعلية شاملة مكرسة لتوثيق وتكريم سيرة 100 بطل من أبطال
                حرب أكتوبر المجيدة.
              </p>

              <p>
                يهدف المشروع إلى الحفاظ على ذاكرة هؤلاء الأبطال الذين ضحوا بأنفسهم من أجل الوطن، وتوفير منصة تعليمية
                تفاعلية للأجيال الحالية والقادمة.
              </p>

              <h2 className="text-2xl font-bold mt-8 mb-4">المميزات الرئيسية</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>توثيق شامل لـ 100 بطل من أبطال حرب أكتوبر</li>
                <li>كتاب تفاعلي يوثق أحداث الحرب والمعارك</li>
                <li>تجارب واقع افتراضي لمعايشة أحداث الحرب</li>
                <li>نظام بحث متقدم وتصفية حسب الفئات</li>
                <li>تطبيق PWA يعمل بدون اتصال بالإنترنت</li>
              </ul>

              <h2 className="text-2xl font-bold mt-8 mb-4">الفريق</h2>
              <p>
                تم تطوير هذا المشروع بواسطة فريق متخصص من المطورين والمصممين والمؤرخين الذين يؤمنون بأهمية توثيق التاريخ
                والحفاظ على ذاكرة الأبطال.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
