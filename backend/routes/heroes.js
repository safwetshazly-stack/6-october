const express = require("express")
const router = express.Router()
const Hero = require("../models/Hero")

// Get all heroes
router.get("/", async (req, res) => {
  try {
    const { category, tags, search, page = 1, limit = 20 } = req.query

    const query = {}
    if (category) query.category = category
    if (tags) query.tags = { $in: tags.split(",") }
    if (search) query.$text = { $search: search }

    const heroes = await Hero.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ created_at: -1 })

    const total = await Hero.countDocuments(query)

    res.json({
      heroes,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get single hero
router.get("/:id", async (req, res) => {
  try {
    const hero = await Hero.findById(req.params.id)
    if (!hero) return res.status(404).json({ message: "Hero not found" })

    await hero.incrementViewCount()
    res.json(hero)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Create hero (admin only)
router.post("/", async (req, res) => {
  const hero = new Hero(req.body)
  try {
    const newHero = await hero.save()
    res.status(201).json(newHero)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Update hero
router.put("/:id", async (req, res) => {
  try {
    const hero = await Hero.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(hero)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Delete hero
router.delete("/:id", async (req, res) => {
  try {
    await Hero.findByIdAndDelete(req.params.id)
    res.json({ message: "Hero deleted" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
