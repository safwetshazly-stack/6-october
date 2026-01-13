const express = require("express")
const router = express.Router()

// Get book chapters
router.get("/chapters", async (req, res) => {
  try {
    const chapters = [
      {
        id: 1,
        title_ar: "مقدمة عن حرب أكتوبر",
        title_en: "Introduction to October War",
        content_ar: "حرب أكتوبر المجيدة...",
        content_en: "The glorious October War...",
        images: [],
      },
      {
        id: 2,
        title_ar: "الأبطال العسكريون",
        title_en: "Military Heroes",
        content_ar: "قادة الجيش المصري...",
        content_en: "Leaders of the Egyptian Army...",
        images: [],
      },
    ]
    res.json(chapters)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get full book
router.get("/full", async (req, res) => {
  try {
    const book = {
      title_ar: "لولاهم لما كان اليوم مثل اليوم",
      title_en: "Without Them, Today Wouldn't Be Like Today",
      chapters: [],
    }
    res.json(book)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
