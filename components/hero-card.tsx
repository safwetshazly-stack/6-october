"use client"

import type React from "react"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Hero } from "@/lib/types"
import { useState } from "react"

interface HeroCardProps {
  hero: Hero
  onFavoriteChange?: (isFavorite: boolean) => void
  isFavorite?: boolean
}

export function HeroCard({ hero, onFavoriteChange, isFavorite = false }: HeroCardProps) {
  const [loading, setLoading] = useState(false)

  const handleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (isFavorite) {
        await fetch("/api/favorites", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ hero_id: hero.id }),
        })
      } else {
        await fetch("/api/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ hero_id: hero.id }),
        })
      }
      onFavoriteChange?.(!isFavorite)
    } catch (error) {
      console.error("Failed to update favorite:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Link href={`/heroes/${hero.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
        {hero.image_url && (
          <img src={hero.image_url || "/placeholder.svg"} alt={hero.name_ar} className="w-full h-48 object-cover" />
        )}
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-xl font-bold text-foreground mb-2">{hero.name_ar}</h3>
          <p className="text-primary font-semibold mb-3">{hero.rank_ar}</p>
          <p className="text-muted line-clamp-3 flex-1">{hero.bio_ar}</p>
          <Button
            onClick={handleFavorite}
            disabled={loading}
            variant={isFavorite ? "default" : "outline"}
            className="mt-4 w-full"
          >
            {isFavorite ? "★ مفضل" : "☆ أضف للمفضلة"}
          </Button>
        </div>
      </Card>
    </Link>
  )
}
