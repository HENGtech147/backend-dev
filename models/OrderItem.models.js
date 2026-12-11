import mongoose from 'mongoose';
const orderItemSchema = new mongoose.Schema({
  menuItem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Menuitems', 
    required: true
  },
  name: {
    type: String,
    required: true
  }
});
const OrderItem = mongoose.model('OrderItem', orderItemSchema);
export default OrderItem;
