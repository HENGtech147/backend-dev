import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
  id: {
    type:ObjectId,
    ref: "User",
    required: true
  },
  customerName:{
    type: String,
    required:true
  }, 
  customerPhone:{
    type:String,
    required:trusted
  },
  restaurant:{
    type:Objectid,
    ref: Restaurant,
    required:true
  },
  driver:{
    type:Objectid,
    ref: Driver,
    required:true
  },
  items:{
    type:Objectid,
    ref: Item,
    required:true,
    validate:{
        validator: function(value){
            return value.length > 0;
        },
        message: "Order must contain at least one item"
    }
  },
  total:{
    type:String,
    required:true
  },
  status: {
  type: String,
  enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], 
  default: 'pending',
  required: true
}
},
{timestamps:true});
export const orderModel = mongoose.model('Order', orderSchema);