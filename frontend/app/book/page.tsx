"use client"

import { useState } from "react"
import Navigation from "@/components/Navigation"
import Footer from "@/components/Footer"
import { BookOpen, Download, Share2 } from "lucide-react"

export default function BookPage() {
  const [currentChapter, setCurrentChapter] = useState(0)

  const chapters = [
    {
      id: 1,
      title: "مقدمة عن حرب أكتوبر",
      content: "حرب أكتوبر المجيدة هي حرب شنتها مصر وسوريا ضد إسرائيل في عام 1973...",
    },
    {
      id: 2,
      title: "الأبطال العسكريون",
      content: "قادة الجيش المصري الذين قادوا المعارك بشجاعة واستبسال...",
    },
    {
      id: 3,
      title: "المعارك الرئيسية",
      content: "تفاصيل المعارك الرئيسية التي وقعت خلال حرب أكتوبر...",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <BookOpen className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold">الكتاب التفاعلي</h1>
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-8">
            {chapters.map((chapter, i) => (
              <button
                key={chapter.id}
                onClick={() => setCurrentChapter(i)}
                className={`p-4 rounded-lg border-2 transition ${
                  currentChapter === i ? "border-primary bg-primary/10" : "border-border hover:border-primary"
                }`}
              >
                <div className="text-sm font-semibold">الفصل {chapter.id}</div>
                <div className="text-xs text-muted-foreground mt-1">{chapter.title}</div>
              </button>
            ))}
          </div>

          {/* Book Content */}
          <div className="bg-card rounded-lg p-8 mb-8">
            <h2 className="text-3xl font-bold mb-4">{chapters[currentChapter].title}</h2>
            <p className="text-lg leading-relaxed text-foreground mb-6">{chapters[currentChapter].content}</p>
            <p className="text-muted-foreground">
              محتوى الفصل يتم تحديثه بشكل مستمر مع إضافة المزيد من المعلومات والصور...
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-4 justify-center">
            <button className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary-dark transition">
              <Download className="w-5 h-5" />
              تحميل الكتاب
            </button>
            <button className="flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition">
              <Share2 className="w-5 h-5" />
              مشاركة
            </button>
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-12">
            <button
              onClick={() => setCurrentChapter(Math.max(0, currentChapter - 1))}
              disabled={currentChapter === 0}
              className="px-6 py-2 border border-border rounded-lg disabled:opacity-50 hover:bg-card transition"
            >
              الفصل السابق
            </button>
            <button
              onClick={() => setCurrentChapter(Math.min(chapters.length - 1, currentChapter + 1))}
              disabled={currentChapter === chapters.length - 1}
              className="px-6 py-2 border border-border rounded-lg disabled:opacity-50 hover:bg-card transition"
            >
              الفصل التالي
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
