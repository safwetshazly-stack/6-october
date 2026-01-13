"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ImageUpload } from "@/components/image-upload"

export default function NewHeroPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name_ar: "",
    name_en: "",
    rank_ar: "",
    rank_en: "",
    bio_ar: "",
    bio_en: "",
    image_url: "",
    birth_date: "",
    death_date: "",
    military_unit_ar: "",
    military_unit_en: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/heroes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        router.push("/admin/heroes")
      } else {
        alert("فشل إضافة البطل")
      }
    } catch (error) {
      console.error("Error:", error)
      alert("حدث خطأ")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/admin" className="text-2xl font-bold text-primary">
            لولاهم - إضافة بطل
          </Link>
          <Link href="/admin/heroes">
            <Button variant="ghost">← العودة</Button>
          </Link>
        </div>
      </nav>

      {/* Form */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">الصورة</label>
                <ImageUpload
                  onUpload={(url) => setFormData({ ...formData, image_url: url })}
                  type="hero"
                  label="اختر صورة البطل"
                />
              </div>

              {/* Arabic Fields */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">الاسم (عربي)</label>
                <Input
                  value={formData.name_ar}
                  onChange={(e) => setFormData({ ...formData, name_ar: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">الرتبة (عربي)</label>
                <Input
                  value={formData.rank_ar}
                  onChange={(e) => setFormData({ ...formData, rank_ar: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">السيرة الذاتية (عربي)</label>
                <textarea
                  value={formData.bio_ar}
                  onChange={(e) => setFormData({ ...formData, bio_ar: e.target.value })}
                  className="w-full p-2 border border-border rounded-lg bg-background text-foreground"
                  rows={4}
                />
              </div>

              {/* English Fields */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">الاسم (إنجليزي)</label>
                <Input
                  value={formData.name_en}
                  onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">الرتبة (إنجليزي)</label>
                <Input
                  value={formData.rank_en}
                  onChange={(e) => setFormData({ ...formData, rank_en: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">السيرة الذاتية (إنجليزي)</label>
                <textarea
                  value={formData.bio_en}
                  onChange={(e) => setFormData({ ...formData, bio_en: e.target.value })}
                  className="w-full p-2 border border-border rounded-lg bg-background text-foreground"
                  rows={4}
                />
              </div>

              {/* Other Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">تاريخ الميلاد</label>
                  <Input
                    type="date"
                    value={formData.birth_date}
                    onChange={(e) => setFormData({ ...formData, birth_date: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">تاريخ الوفاة</label>
                  <Input
                    type="date"
                    value={formData.death_date}
                    onChange={(e) => setFormData({ ...formData, death_date: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">الوحدة العسكرية (عربي)</label>
                <Input
                  value={formData.military_unit_ar}
                  onChange={(e) => setFormData({ ...formData, military_unit_ar: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">الوحدة العسكرية (إنجليزي)</label>
                <Input
                  value={formData.military_unit_en}
                  onChange={(e) => setFormData({ ...formData, military_unit_en: e.target.value })}
                />
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-secondary hover:bg-primary-dark"
              >
                {loading ? "جاري الإضافة..." : "إضافة البطل"}
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </main>
  )
}
