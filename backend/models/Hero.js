const mongoose = require("mongoose")

const HeroSchema = new mongoose.Schema(
  {
    display_name: {
      type: String,
      required: [true, "Hero name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    nickname: {
      type: String,
      trim: true,
    },
    rank: {
      type: String,
      required: [true, "Military rank is required"],
    },
    military_unit: {
      type: String,
      required: [true, "Military unit is required"],
    },
    birth_place_ar: String,
    birth_place_en: String,
    birth_date: String,
    role_summary: {
      type: String,
      required: [true, "Role summary is required"],
      maxlength: [500, "Summary cannot exceed 500 characters"],
    },
    full_bio: {
      type: String,
      required: [true, "Full biography is required"],
    },
    achievements: [
      {
        text: String,
        date: String,
        significance: {
          type: String,
          enum: ["low", "medium", "high"],
          default: "medium",
        },
      },
    ],
    media_sources: {
      photos: [
        {
          url: String,
          caption_ar: String,
          caption_en: String,
          verified: { type: Boolean, default: false },
        },
      ],
      videos: [
        {
          url: String,
          title: String,
          description: String,
        },
      ],
    },
    tags: [String],
    category: {
      type: String,
      enum: ["military_leader", "soldier", "pilot", "navy", "intelligence", "medical", "logistics", "civilian"],
      default: "soldier",
    },
    significance_level: {
      type: String,
      enum: ["very_high", "high", "medium", "low"],
      default: "medium",
    },
    view_count: { type: Number, default: 0 },
    share_count: { type: Number, default: 0 },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  },
)

// Indexes for search and filtering
HeroSchema.index({ display_name: "text", role_summary: "text", full_bio: "text" })
HeroSchema.index({ tags: 1 })
HeroSchema.index({ category: 1 })
HeroSchema.index({ created_at: -1 })

HeroSchema.methods.incrementViewCount = function () {
  this.view_count += 1
  return this.save()
}

module.exports = mongoose.model("Hero", HeroSchema)
