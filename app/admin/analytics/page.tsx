"use client"

import { useEffect, useState } from "react"
import { redirect } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface AnalyticsEvent {
  id: string
  event_type: string
  hero_id?: string
  book_id?: string
  created_at: string
  metadata?: Record<string, unknown>
}

export default function AnalyticsPage() {
  const [events, setEvents] = useState<AnalyticsEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalEvents: 0,
    uniqueUsers: 0,
    topEvents: [] as { event: string; count: number }[],
  })

  useEffect(() => {
    const fetchAnalytics = async () => {
      const supabase = createClient()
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

      const response = await fetch("/api/analytics?days=30")
      const data = await response.json()

      setEvents(data)

      // Calculate stats
      const eventCounts: Record<string, number> = {}
      data.forEach((event: AnalyticsEvent) => {
        eventCounts[event.event_type] = (eventCounts[event.event_type] || 0) + 1
      })

      const topEvents = Object.entries(eventCounts)
        .map(([event, count]) => ({ event, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5)

      setStats({
        totalEvents: data.length,
        uniqueUsers: new Set(data.map((e: AnalyticsEvent) => e.id)).size,
        topEvents,
      })

      setLoading(false)
    }

    fetchAnalytics()
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/admin" className="text-2xl font-bold text-primary">
            لولاهم - التحليلات
          </Link>
          <Link href="/admin">
            <Button variant="ghost">← العودة</Button>
          </Link>
        </div>
      </nav>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">التحليلات</h1>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted">جاري التحميل...</p>
            </div>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">إجمالي الأحداث</h3>
                  <p className="text-4xl font-bold text-primary">{stats.totalEvents}</p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">المستخدمون الفريدون</h3>
                  <p className="text-4xl font-bold text-primary">{stats.uniqueUsers}</p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">أكثر الأحداث</h3>
                  <div className="space-y-2">
                    {stats.topEvents.map((event) => (
                      <div key={event.event} className="flex justify-between">
                        <span className="text-foreground">{event.event}</span>
                        <span className="text-primary font-semibold">{event.count}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Events List */}
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">الأحداث الأخيرة</h2>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {events.map((event) => (
                    <div key={event.id} className="p-4 bg-secondary rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-foreground">{event.event_type}</p>
                          <p className="text-sm text-muted">{new Date(event.created_at).toLocaleString("ar-EG")}</p>
                        </div>
                        {event.metadata && <p className="text-sm text-muted">{JSON.stringify(event.metadata)}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          )}
        </div>
      </section>
    </main>
  )
}
