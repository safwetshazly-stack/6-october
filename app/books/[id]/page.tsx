import { notFound } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: book } = await supabase.from("books").select("*").eq("id", id).single()

  if (!book) {
    notFound()
  }

  const { data: chapters } = await supabase
    .from("book_chapters")
    .select("*")
    .eq("book_id", id)
    .order("chapter_number", { ascending: true })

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

      {/* Book Detail */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/books">
            <Button variant="ghost" className="mb-6">
              ← العودة للكتب
            </Button>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Cover */}
            <div className="md:col-span-1">
              {book.cover_image_url && (
                <img
                  src={book.cover_image_url || "/placeholder.svg"}
                  alt={book.title_ar}
                  className="w-full rounded-lg shadow-lg"
                />
              )}
            </div>

            {/* Details */}
            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold text-foreground mb-2">{book.title_ar}</h1>
              <p className="text-xl text-primary font-semibold mb-6">{book.author_ar}</p>

              <Card className="p-6 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  {book.published_date && (
                    <div>
                      <p className="text-muted text-sm">تاريخ النشر</p>
                      <p className="text-foreground font-semibold">
                        {new Date(book.published_date).toLocaleDateString("ar-EG")}
                      </p>
                    </div>
                  )}
                  {book.total_pages && (
                    <div>
                      <p className="text-muted text-sm">عدد الصفحات</p>
                      <p className="text-foreground font-semibold">{book.total_pages}</p>
                    </div>
                  )}
                </div>
              </Card>

              {book.description_ar && (
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">الوصف</h2>
                  <p className="text-foreground leading-relaxed whitespace-pre-wrap">{book.description_ar}</p>
                </div>
              )}
            </div>
          </div>

          {/* Chapters */}
          {chapters && chapters.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">الفصول</h2>
              <div className="space-y-4">
                {chapters.map((chapter) => (
                  <Card key={chapter.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-foreground mb-2">
                          الفصل {chapter.chapter_number}: {chapter.title_ar}
                        </h3>
                        <p className="text-muted line-clamp-2">{chapter.content_ar}</p>
                      </div>
                      {chapter.page_number && (
                        <p className="text-primary font-semibold ml-4">ص {chapter.page_number}</p>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
