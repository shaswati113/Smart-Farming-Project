import mongoose, { Schema } from "mongoose";

const farmSchema = new Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FarmerProfile",
      required: true,
    },
    name: {
      type: String,
      unique:true,
      required: true,
    },
    region: {
      type: String,
      required: true,
      enum: ["Central", "North", "East", "West", "South"],
    },
    farm_location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        //required: true,
      },
    },
    farm_size: {
      type: Number,
      //required: true,
    },
    water_source: {
      type: String,
      //required: true,
    },
    altitude: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const Farm = mongoose.model("farm", farmSchema);
