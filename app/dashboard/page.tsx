"use client"

import { redirect } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const { data: favorites } = await supabase.from("favorites").select("*").eq("user_id", user.id)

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
          <h1 className="text-4xl font-bold text-foreground mb-8">مرحبا، {profile?.full_name || user.email}</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">المفضلة</h3>
              <p className="text-4xl font-bold text-primary">{favorites?.length || 0}</p>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">البريد الإلكتروني</h3>
              <p className="text-foreground">{user.email}</p>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-2">عضو منذ</h3>
              <p className="text-foreground">{new Date(user.created_at).toLocaleDateString("ar-EG")}</p>
            </Card>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">الإجراءات السريعة</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link href="/heroes">
                <Button className="w-full bg-primary text-secondary hover:bg-primary-dark">استكشف الأبطال</Button>
              </Link>
              <Link href="/books">
                <Button className="w-full bg-primary text-secondary hover:bg-primary-dark">اقرأ الكتب</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
