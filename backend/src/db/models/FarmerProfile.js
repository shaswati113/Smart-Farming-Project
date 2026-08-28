import mongoose, { Schema } from "mongoose";
 
const FarmerProfileSchema = new Schema({
  username: { 
    type: String, 
    required: true, 
    unique: true 
  },
  name:{
    type: String, 
    required: true, 
  },
  email:{
    type: String, 
    required: true, 
    unique:true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  phone:{
    type:String,
    required:true,
    match: /^\d{10}$/,
  },
  address:{
    type:String, 
    required:true, 
  },
},{
  timestamps:true
});

export const FarmerProfile = mongoose.model(
  "FarmerProfile",
  FarmerProfileSchema,
);
