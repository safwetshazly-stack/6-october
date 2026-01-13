"use client"

import { useEffect, useState } from "react"
import { redirect } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { Hero } from "@/lib/types"

export default function AdminHeroesPage() {
  const [heroes, setHeroes] = useState<Hero[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  useEffect(() => {
    const fetchHeroes = async () => {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        redirect("/auth/login")
      }

      const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()

      if (profile?.role !== "admin") {
        redirect("/")
      }

      const { data } = await supabase.from("heroes").select("*")
      setHeroes(data || [])
      setLoading(false)
    }

    fetchHeroes()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا البطل؟")) return

    try {
      const response = await fetch(`/api/heroes/${id}`, { method: "DELETE" })
      if (response.ok) {
        setHeroes(heroes.filter((h) => h.id !== id))
      }
    } catch (error) {
      console.error("Delete error:", error)
      alert("فشل حذف البطل")
    }
  }

  const filteredHeroes = heroes.filter(
    (hero) =>
      hero.name_ar.includes(search) ||
      hero.name_en.toLowerCase().includes(search.toLowerCase()) ||
      hero.rank_ar?.includes(search),
  )

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/admin" className="text-2xl font-bold text-primary">
            لولاهم - إدارة الأبطال
          </Link>
          <Link href="/admin">
            <Button variant="ghost">← العودة</Button>
          </Link>
        </div>
      </nav>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-foreground">إدارة الأبطال</h1>
            <Link href="/admin/heroes/new">
              <Button className="bg-primary text-secondary hover:bg-primary-dark">+ إضافة بطل</Button>
            </Link>
          </div>

          <Card className="p-6 mb-6">
            <Input
              type="text"
              placeholder="ابحث عن بطل..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full"
            />
          </Card>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted">جاري التحميل...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredHeroes.map((hero) => (
                <Card key={hero.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2">{hero.name_ar}</h3>
                      <p className="text-primary font-semibold mb-2">{hero.rank_ar}</p>
                      <p className="text-muted line-clamp-2">{hero.bio_ar}</p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Link href={`/admin/heroes/${hero.id}/edit`}>
                        <Button variant="outline">تعديل</Button>
                      </Link>
                      <Button variant="destructive" onClick={() => handleDelete(hero.id)}>
                        حذف
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
