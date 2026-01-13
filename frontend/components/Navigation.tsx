"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary">
          لولاهم
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          <Link href="/" className="hover:text-primary transition">
            الرئيسية
          </Link>
          <Link href="/heroes" className="hover:text-primary transition">
            الأبطال
          </Link>
          <Link href="/book" className="hover:text-primary transition">
            الكتاب
          </Link>
          <Link href="/about" className="hover:text-primary transition">
            عن المشروع
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <Link href="/" className="hover:text-primary transition">
              الرئيسية
            </Link>
            <Link href="/heroes" className="hover:text-primary transition">
              الأبطال
            </Link>
            <Link href="/book" className="hover:text-primary transition">
              الكتاب
            </Link>
            <Link href="/about" className="hover:text-primary transition">
              عن المشروع
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
