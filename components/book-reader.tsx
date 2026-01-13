"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { BookChapter } from "@/lib/types"

interface BookReaderProps {
  chapters: BookChapter[]
  bookTitle: string
}

export function BookReader({ chapters, bookTitle }: BookReaderProps) {
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0)
  const [fontSize, setFontSize] = useState(16)
  const [lineHeight, setLineHeight] = useState(1.6)
  const [bookmarks, setBookmarks] = useState<string[]>([])

  const currentChapter = chapters[currentChapterIndex]

  useEffect(() => {
    const saved = localStorage.getItem(`bookmarks-${bookTitle}`)
    if (saved) {
      setBookmarks(JSON.parse(saved))
    }
  }, [bookTitle])

  const toggleBookmark = () => {
    const newBookmarks = bookmarks.includes(currentChapter.id)
      ? bookmarks.filter((id) => id !== currentChapter.id)
      : [...bookmarks, currentChapter.id]

    setBookmarks(newBookmarks)
    localStorage.setItem(`bookmarks-${bookTitle}`, JSON.stringify(newBookmarks))
  }

  const goToNextChapter = () => {
    if (currentChapterIndex < chapters.length - 1) {
      setCurrentChapterIndex(currentChapterIndex + 1)
      window.scrollTo(0, 0)
    }
  }

  const goToPreviousChapter = () => {
    if (currentChapterIndex > 0) {
      setCurrentChapterIndex(currentChapterIndex - 1)
      window.scrollTo(0, 0)
    }
  }

  return (
    <div className="space-y-6">
      {/* Reader Controls */}
      <Card className="p-6 sticky top-20 z-40 bg-background/95 backdrop-blur">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted">حجم الخط:</span>
            <input
              type="range"
              min="12"
              max="24"
              value={fontSize}
              onChange={(e) => setFontSize(Number.parseInt(e.target.value))}
              className="w-24"
            />
            <span className="text-sm text-foreground">{fontSize}px</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted">ارتفاع السطر:</span>
            <input
              type="range"
              min="1"
              max="2.5"
              step="0.1"
              value={lineHeight}
              onChange={(e) => setLineHeight(Number.parseFloat(e.target.value))}
              className="w-24"
            />
            <span className="text-sm text-foreground">{lineHeight.toFixed(1)}</span>
          </div>

          <Button
            onClick={toggleBookmark}
            variant={bookmarks.includes(currentChapter.id) ? "default" : "outline"}
            className="whitespace-nowrap"
          >
            {bookmarks.includes(currentChapter.id) ? "★ مرجعي" : "☆ أضف مرجع"}
          </Button>
        </div>
      </Card>

      {/* Chapter Content */}
      <Card className="p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            الفصل {currentChapter.chapter_number}: {currentChapter.title_ar}
          </h2>
          {currentChapter.page_number && <p className="text-muted">الصفحة {currentChapter.page_number}</p>}
        </div>

        <div
          className="prose prose-invert max-w-none text-foreground"
          style={{
            fontSize: `${fontSize}px`,
            lineHeight: lineHeight,
          }}
        >
          <p className="whitespace-pre-wrap">{currentChapter.content_ar}</p>
        </div>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between items-center gap-4">
        <Button
          onClick={goToPreviousChapter}
          disabled={currentChapterIndex === 0}
          variant="outline"
          className="flex-1 bg-transparent"
        >
          ← الفصل السابق
        </Button>

        <div className="text-center text-muted">
          الفصل {currentChapterIndex + 1} من {chapters.length}
        </div>

        <Button
          onClick={goToNextChapter}
          disabled={currentChapterIndex === chapters.length - 1}
          className="flex-1 bg-primary text-secondary hover:bg-primary-dark"
        >
          الفصل التالي →
        </Button>
      </div>

      {/* Chapter List */}
      <Card className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-4">قائمة الفصول</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-96 overflow-y-auto">
          {chapters.map((chapter, index) => (
            <button
              key={chapter.id}
              onClick={() => {
                setCurrentChapterIndex(index)
                window.scrollTo(0, 0)
              }}
              className={`p-3 text-right rounded-lg transition-colors ${
                index === currentChapterIndex
                  ? "bg-primary text-secondary"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              <div className="font-semibold">الفصل {chapter.chapter_number}</div>
              <div className="text-sm opacity-75">{chapter.title_ar}</div>
            </button>
          ))}
        </div>
      </Card>
    </div>
  )
}
