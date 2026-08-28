import mongoose, {Schema} from 'mongoose'

const soilSchema= new Schema({
    farm:{ 
        type: mongoose.Schema.Types.ObjectId,
        ref: "farm",
        required: true,
    },    
    soil_type: {
      type: String,
      enum: ["Loamy", "Clay", "Sandy", "Silt"],
      required: true,
    },
    soil_moisture:{
        type: Number, 
        min:0,
        required:true,
    },
    soil_ph:{
        type: Number, 
        min:0,
        max:14,
        required:true,
    },
    nitrogen:{
        type: Number, 
        min:0,
        required:true,
    },
    phosphorus:{
        type: Number, 
        min:0,
        required:true,
    },
    potassium:{
        type: Number, 
        min:0,
        required:true,
    },
    organic_carbon:{
        type: Number, 
        min:0,
        required:true,
    },
},
{
    timestamps: true,
})

export const Soil=mongoose.model('soil',soilSchema)