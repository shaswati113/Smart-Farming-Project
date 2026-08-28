import mongoose, { Schema } from "mongoose";

const cropSchema = new Schema( 
  {
    farm: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "farm",
      required: true,
    },
    crop_type: {
      type: String,
      required: true,
    },
    variety: String,
    season: {
      type: String,
      enum: ["Zaid", "Kharif", "Rabi"],
      required: true,
    },
    stage: {
      type: String,
      enum: ["Planned", "Sowed", "Growing","Harvested"],
      //required: true,
    },
    planted_on: {
      type: Date,
      //required: true,
    },
    expected_harvest: {
      type: Date,
      //required: true,
    },
    area_allocated: {
      type: Number,
      //required: true,
    },
    irrigation_system: {
      type: String,
      enum: ["Sprinkler", "Rainfed", "Canal", "Drip"],
      required: true,
    },
    fertilizer_used: {
      type:Number,
      required: true,
    },
    pesticide_used: { 
        type:Number, 
        required: true },
  },
  {
    timestamps: true,
  },
);

export const Crop = mongoose.model("crop", cropSchema);
