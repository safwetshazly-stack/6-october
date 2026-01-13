const express = require("express")
const router = express.Router()

// Get analytics
router.get("/", async (req, res) => {
  try {
    const analytics = {
      total_views: 0,
      total_shares: 0,
      top_heroes: [],
      daily_stats: [],
    }
    res.json(analytics)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
