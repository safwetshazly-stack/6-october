import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/server"

export default async function Home() {
  const supabase = await createClient()

  // Fetch featured heroes
  const { data: heroes } = await supabase.from("heroes").select("*").limit(6)

  return (
    <main className="min-h-screen">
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
            <Link href="/auth/login">
              <Button>دخول</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary to-background py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">لولاهم</h1>
          <p className="text-xl text-muted mb-8 max-w-2xl mx-auto">بدون هم، اليوم لن يكون كما هو اليوم</p>
          <p className="text-lg text-foreground mb-12 max-w-3xl mx-auto">
            منصة توثيق شاملة لمئة بطل من أبطال حرب أكتوبر المجيدة، تحتفي بتضحياتهم وإنجازاتهم
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/heroes">
              <Button size="lg" className="bg-primary text-secondary hover:bg-primary-dark">
                استكشف الأبطال
              </Button>
            </Link>
            <Link href="/books">
              <Button size="lg" variant="outline">
                اقرأ الكتب
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Heroes */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">أبطال مختارون</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {heroes?.map((hero) => (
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
          <div className="text-center mt-12">
            <Link href="/heroes">
              <Button size="lg" variant="outline">
                عرض جميع الأبطال
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-secondary text-background py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-primary">عن المشروع</h2>
          <p className="text-lg mb-6 leading-relaxed">
            مشروع لولاهم هو منصة رقمية شاملة مكرسة لتوثيق وتكريم مئة بطل من أبطال حرب أكتوبر المجيدة. يهدف المشروع إلى
            الحفاظ على ذاكرة هؤلاء الأبطال وتعريف الأجيال الجديدة بتضحياتهم وإنجازاتهم.
          </p>
          <p className="text-lg leading-relaxed">
            من خلال هذه المنصة، يمكنك استكشاف قصص الأبطال، قراءة الكتب التوثيقية، والمشاركة في المجتمع.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto text-center text-muted">
          <p>&copy; 2025 لولاهم - جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </main>
  )
}
