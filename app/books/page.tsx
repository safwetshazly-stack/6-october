"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { Book } from "@/lib/types"

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBooks = async () => {
      const supabase = createClient()
      const { data } = await supabase.from("books").select("*")
      setBooks(data || [])
      setFilteredBooks(data || [])
      setLoading(false)
    }

    fetchBooks()
  }, [])

  useEffect(() => {
    const filtered = books.filter(
      (book) =>
        book.title_ar.includes(search) ||
        book.title_en.toLowerCase().includes(search.toLowerCase()) ||
        book.author_ar?.includes(search) ||
        book.author_en?.toLowerCase().includes(search.toLowerCase()),
    )
    setFilteredBooks(filtered)
  }, [search, books])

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
          <h1 className="text-4xl font-bold mb-4 text-primary">الكتب</h1>
          <p className="text-lg">اقرأ الكتب التوثيقية عن أبطال حرب أكتوبر</p>
        </div>
      </section>

      {/* Search */}
      <section className="py-8 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <Input
            type="text"
            placeholder="ابحث عن كتاب..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
          />
        </div>
      </section>

      {/* Books Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted">جاري التحميل...</p>
            </div>
          ) : filteredBooks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted">لم يتم العثور على كتب</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book) => (
                <Link key={book.id} href={`/books/${book.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                    {book.cover_image_url && (
                      <img
                        src={book.cover_image_url || "/placeholder.svg"}
                        alt={book.title_ar}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-bold text-foreground mb-2">{book.title_ar}</h3>
                      <p className="text-primary font-semibold mb-3">{book.author_ar}</p>
                      <p className="text-muted line-clamp-3 flex-1">{book.description_ar}</p>
                      {book.total_pages && <p className="text-sm text-muted mt-4">{book.total_pages} صفحة</p>}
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
