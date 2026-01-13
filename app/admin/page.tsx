"use client"

import { redirect } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default async function AdminPage() {
  const supabase = await createClient()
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

  const { data: heroesCount } = await supabase.from("heroes").select("*", { count: "exact", head: true })
  const { data: booksCount } = await supabase.from("books").select("*", { count: "exact", head: true })
  const { data: usersCount } = await supabase.from("profiles").select("*", { count: "exact", head: true })
  const { data: analyticsData } = await supabase
    .from("analytics")
    .select("*")
    .gte("created_at", new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString())

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-primary">
            لولاهم - لوحة التحكم
          </Link>
          <div className="flex gap-4">
            <Link href="/">
              <Button variant="ghost">الرئيسية</Button>
            </Link>
            <Button
              onClick={async () => {
                await supabase.auth.signOut()
                redirect("/")
              }}
            >
              خروج
            </Button>
          </div>
        </div>
      </nav>

      {/* Dashboard */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">لوحة التحكم</h1>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">الأبطال</h3>
              <p className="text-4xl font-bold text-primary">{heroesCount?.length || 0}</p>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">الكتب</h3>
              <p className="text-4xl font-bold text-primary">{booksCount?.length || 0}</p>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">المستخدمون</h3>
              <p className="text-4xl font-bold text-primary">{usersCount?.length || 0}</p>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">الأحداث (7 أيام)</h3>
              <p className="text-4xl font-bold text-primary">{analyticsData?.length || 0}</p>
            </Card>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">إدارة الأبطال</h2>
              <p className="text-muted mb-6">أضف أو عدّل أو احذف الأبطال</p>
              <div className="flex gap-4">
                <Link href="/admin/heroes">
                  <Button className="flex-1 bg-primary text-secondary hover:bg-primary-dark">عرض الأبطال</Button>
                </Link>
                <Link href="/admin/heroes/new">
                  <Button className="flex-1 bg-primary text-secondary hover:bg-primary-dark">إضافة بطل</Button>
                </Link>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">إدارة الكتب</h2>
              <p className="text-muted mb-6">أضف أو عدّل أو احذف الكتب والفصول</p>
              <div className="flex gap-4">
                <Link href="/admin/books">
                  <Button className="flex-1 bg-primary text-secondary hover:bg-primary-dark">عرض الكتب</Button>
                </Link>
                <Link href="/admin/books/new">
                  <Button className="flex-1 bg-primary text-secondary hover:bg-primary-dark">إضافة كتاب</Button>
                </Link>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">التحليلات</h2>
              <p className="text-muted mb-6">عرض إحصائيات الاستخدام والأحداث</p>
              <Link href="/admin/analytics" className="w-full">
                <Button className="w-full bg-primary text-secondary hover:bg-primary-dark">عرض التحليلات</Button>
              </Link>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">المستخدمون</h2>
              <p className="text-muted mb-6">إدارة المستخدمين والأدوار</p>
              <Link href="/admin/users" className="w-full">
                <Button className="w-full bg-primary text-secondary hover:bg-primary-dark">عرض المستخدمين</Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
