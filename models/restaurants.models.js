import mongoose from "mongoose";
const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    validate:{
      validator: function(value){
        return value.trim().length > 2;
      }
    }
  },
  id:{
    type: ObjectId,
    required: true
  },
  category:{
    type: String,
    required:true
  },
  address: {
    type: String,
    required: true
  },
  phone:{
    type: String,
    required:true
  },
  rating:{
    type: Number,
    min: 0,
    max: 5
  },
  isOpen:{
    default: true,
    type: Boolean,
  }
}
,{timestamps: true});
export const restaurantModel = mongoose.model('Restaurant', restaurantSchema);