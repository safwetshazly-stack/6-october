import { notFound } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { formatDate } from "@/lib/utils"

export default async function HeroDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: hero } = await supabase.from("heroes").select("*").eq("id", id).single()

  if (!hero) {
    notFound()
  }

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

      {/* Hero Detail */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/heroes">
            <Button variant="ghost" className="mb-6">
              ← العودة للأبطال
            </Button>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Image */}
            <div className="md:col-span-1">
              {hero.image_url && (
                <img
                  src={hero.image_url || "/placeholder.svg"}
                  alt={hero.name_ar}
                  className="w-full rounded-lg shadow-lg"
                />
              )}
            </div>

            {/* Details */}
            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold text-foreground mb-2">{hero.name_ar}</h1>
              <p className="text-2xl text-primary font-semibold mb-6">{hero.rank_ar}</p>

              <Card className="p-6 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  {hero.birth_date && (
                    <div>
                      <p className="text-muted text-sm">تاريخ الميلاد</p>
                      <p className="text-foreground font-semibold">{formatDate(hero.birth_date)}</p>
                    </div>
                  )}
                  {hero.death_date && (
                    <div>
                      <p className="text-muted text-sm">تاريخ الوفاة</p>
                      <p className="text-foreground font-semibold">{formatDate(hero.death_date)}</p>
                    </div>
                  )}
                  {hero.military_unit_ar && (
                    <div>
                      <p className="text-muted text-sm">الوحدة العسكرية</p>
                      <p className="text-foreground font-semibold">{hero.military_unit_ar}</p>
                    </div>
                  )}
                </div>
              </Card>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">السيرة الذاتية</h2>
                <p className="text-foreground leading-relaxed whitespace-pre-wrap">{hero.bio_ar}</p>
              </div>

              {hero.achievements_ar && hero.achievements_ar.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">الإنجازات</h2>
                  <ul className="space-y-2">
                    {hero.achievements_ar.map((achievement, index) => (
                      <li key={index} className="flex items-start gap-3 text-foreground">
                        <span className="text-primary font-bold">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
