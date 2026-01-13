"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { BookOpen, Users, Award, Zap } from "lucide-react"
import Navigation from "@/components/Navigation"
import HeroCard from "@/components/HeroCard"
import Footer from "@/components/Footer"

export default function Home() {
  const [heroes, setHeroes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHeroes()
  }, [])

  const fetchHeroes = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/heroes?limit=6")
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

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-foreground mb-6"
          >
            لولاهم لما كان اليوم مثل اليوم
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            منصة تفاعلية توثق سيرة 100 بطل من أبطال حرب أكتوبر المجيدة
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link
              href="/heroes"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary-dark transition"
            >
              استكشف الأبطال
            </Link>
            <Link
              href="/book"
              className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition"
            >
              اقرأ الكتاب
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">المميزات</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Users, title: "100 بطل", desc: "توثيق شامل لـ 100 بطل" },
              { icon: BookOpen, title: "كتاب تفاعلي", desc: "كتاب كامل عن حرب أكتوبر" },
              { icon: Award, title: "إنجازات", desc: "تفاصيل الإنجازات والبطولات" },
              { icon: Zap, title: "تجارب افتراضية", desc: "تجارب واقع افتراضي" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-center p-6 rounded-lg bg-background"
              >
                <feature.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Heroes */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-12">أبطال مختارون</h2>
          {loading ? (
            <div className="text-center py-12">جاري التحميل...</div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {heroes.map((hero) => (
                <HeroCard key={hero._id} hero={hero} />
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Link
              href="/heroes"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary-dark transition"
            >
              عرض جميع الأبطال
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
