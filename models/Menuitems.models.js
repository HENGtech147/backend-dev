import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
  id: {
    type:ObjectId,
    required:true
  },
  name:{
    type:String,
    required:true,
    validate:{
        trim:true,
    }
  },
  descriptions:{
    type:String,
    required:true,
  },
  price:{
    type:Number,
    required:true,
    ref:restaurants
  },
  restaurant:{
    type:ObjectId,
    ref:Restaurant
  },
  isAvailable:{
    type:Boolean,
    required:true,
    default:true
  },
  },{timestamps:true})
  export const Menuitems = mongoose.model('Menuitems', orderSchema);