import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
  id: {
    type:ObjectId,
    required:true
  },
  restaurant:{
    type:ObjectId,
    ref: Restaurant,
    required:true
  },
  customerName:{
    type:String,
    required:true
  },
  rating:{
    type:Number,
    min:0,
    max:5
  },
  comment:{
    type:String,
    maxlength:500
  }
});