"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { Hero } from "@/lib/types"

export default function HeroesPage() {
  const [heroes, setHeroes] = useState<Hero[]>([])
  const [filteredHeroes, setFilteredHeroes] = useState<Hero[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHeroes = async () => {
      const supabase = createClient()
      const { data } = await supabase.from("heroes").select("*")
      setHeroes(data || [])
      setFilteredHeroes(data || [])
      setLoading(false)
    }

    fetchHeroes()
  }, [])

  useEffect(() => {
    const filtered = heroes.filter(
      (hero) =>
        hero.name_ar.includes(search) ||
        hero.name_en.toLowerCase().includes(search.toLowerCase()) ||
        hero.rank_ar?.includes(search) ||
        hero.rank_en?.toLowerCase().includes(search.toLowerCase()),
    )
    setFilteredHeroes(filtered)
  }, [search, heroes])

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary">
            لولاهم
          </Link>
          <div className="flex gap-4">
            <Link href="/heroes">
              <Button variant="ghost">الأبطال</Button>
            </Link>
            <Link href="/books">
              <Button variant="ghost">الكتب</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-secondary text-background py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4 text-primary">الأبطال</h1>
          <p className="text-lg">استكشف قصص مئة بطل من أبطال حرب أكتوبر</p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <Input
            type="text"
            placeholder="ابحث عن بطل..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
          />
        </div>
      </section>

      {/* Heroes Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted">جاري التحميل...</p>
            </div>
          ) : filteredHeroes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted">لم يتم العثور على أبطال</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredHeroes.map((hero) => (
                <Link key={hero.id} href={`/heroes/${hero.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                    {hero.image_url && (
                      <img
                        src={hero.image_url || "/placeholder.svg"}
                        alt={hero.name_ar}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-foreground mb-2">{hero.name_ar}</h3>
                      <p className="text-primary font-semibold mb-3">{hero.rank_ar}</p>
                      <p className="text-muted line-clamp-3">{hero.bio_ar}</p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
