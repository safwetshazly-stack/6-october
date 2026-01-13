"use client"

import Link from "next/link"
import { motion } from "framer-motion"

interface Hero {
  _id: string
  display_name: string
  rank: string
  role_summary: string
  category: string
}

export default function HeroCard({ hero }: { hero: Hero }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary transition"
    >
      <div className="bg-gradient-to-r from-primary to-primary-dark h-32"></div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{hero.display_name}</h3>
        <p className="text-sm text-primary mb-2">{hero.rank}</p>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{hero.role_summary}</p>
        <Link
          href={`/heroes/${hero._id}`}
          className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-semibold hover:bg-primary-dark transition"
        >
          اقرأ المزيد
        </Link>
      </div>
    </motion.div>
  )
}
