import { notFound } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { BookReader } from "@/components/book-reader"

export default async function BookReaderPage({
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

  if (!chapters || chapters.length === 0) {
    return (
      <main className="min-h-screen bg-background">
        <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-primary">
              لولاهم
            </Link>
          </div>
        </nav>

        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">لا توجد فصول</h1>
            <p className="text-muted mb-6">هذا الكتاب لم يتم إضافة فصول له بعد</p>
            <Link href={`/books/${id}`}>
              <Button>العودة للكتاب</Button>
            </Link>
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary">
            لولاهم
          </Link>
          <Link href={`/books/${id}`}>
            <Button variant="ghost">← العودة للكتاب</Button>
          </Link>
        </div>
      </nav>

      {/* Reader */}
      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-2">{book.title_ar}</h1>
          <p className="text-primary font-semibold mb-8">{book.author_ar}</p>

          <BookReader chapters={chapters} bookTitle={book.title_ar} />
        </div>
      </section>
    </main>
  )
}
