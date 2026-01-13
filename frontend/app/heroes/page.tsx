"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/Navigation"
import Footer from "@/components/Footer"
import HeroCard from "@/components/HeroCard"
import { Search } from "lucide-react"

export default function HeroesPage() {
  const [heroes, setHeroes] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchHeroes()
  }, [search, category, page])

  const fetchHeroes = async () => {
    try {
      setLoading(true)
      let url = `http://localhost:5000/api/heroes?page=${page}&limit=20`
      if (search) url += `&search=${search}`
      if (category) url += `&category=${category}`

      const response = await fetch(url)
      const data = await response.json()
      setHeroes(data.heroes || [])
    } catch (error) {
      console.error("Error fetching heroes:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="py-12 px-4 bg-card">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-8">الأبطال</h1>

          {/* Search and Filter */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="relative">
              <Search className="absolute right-3 top-3 text-muted-foreground" />
              <input
                type="text"
                placeholder="ابحث عن بطل..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setPage(1)
                }}
                className="w-full pr-10 pl-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value)
                setPage(1)
              }}
              className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">جميع الفئات</option>
              <option value="military_leader">قائد عسكري</option>
              <option value="soldier">جندي</option>
              <option value="pilot">طيار</option>
              <option value="navy">بحري</option>
            </select>
          </div>

          {/* Heroes Grid */}
          {loading ? (
            <div className="text-center py-12">جاري التحميل...</div>
          ) : (
            <div className="grid md:grid-cols-4 gap-6">
              {heroes.map((hero) => (
                <HeroCard key={hero._id} hero={hero} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="flex justify-center gap-4 mt-12">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 border border-border rounded-lg disabled:opacity-50"
            >
              السابق
            </button>
            <span className="px-4 py-2">{page}</span>
            <button
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 border border-border rounded-lg hover:bg-card"
            >
              التالي
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
