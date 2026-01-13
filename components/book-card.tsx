import Link from "next/link"
import { Card } from "@/components/ui/card"
import type { Book } from "@/lib/types"

interface BookCardProps {
  book: Book
}

export function BookCard({ book }: BookCardProps) {
  return (
    <Link href={`/books/${book.id}`}>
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
  )
}
