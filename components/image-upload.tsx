"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface ImageUploadProps {
  onUpload: (url: string) => void
  type: "hero" | "book"
  label?: string
}

export function ImageUpload({ onUpload, type, label = "اختر صورة" }: ImageUploadProps) {
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setLoading(true)

    try {
      // Show preview
      const reader = new FileReader()
      reader.onload = (event) => {
        setPreview(event.target?.result as string)
      }
      reader.readAsDataURL(file)

      // Upload file
      const formData = new FormData()
      formData.append("file", file)
      formData.append("type", type)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Upload failed")

      const { url } = await response.json()
      onUpload(url)
    } catch (error) {
      console.error("Upload error:", error)
      alert("فشل تحميل الصورة")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

      {preview && (
        <Card className="p-4">
          <img src={preview || "/placeholder.svg"} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
        </Card>
      )}

      <Button onClick={() => fileInputRef.current?.click()} disabled={loading} className="w-full" variant="outline">
        {loading ? "جاري التحميل..." : label}
      </Button>
    </div>
  )
}
