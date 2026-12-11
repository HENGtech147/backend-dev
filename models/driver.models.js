import mongoose from "mongoose";
const driverSchema = new mongoose.Schema({
    id:{
        type:ObjectId,
        required:true
    },
    name:{
        type:String,
        required:true,
        trim:true,
        validate:{
            validator: function(value){
                return value.trim().length > 2;
            }
        }
    },
    phone:{
        type:String,
        required:true,
        unique:true,
        uniqueCaseInsensitive:true,
    },
    vehicle:{
        type:String,
        required:true
    },
    isAvailable:{
        type:Boolean,   
        required:true,
        default:true
}
},
{timestamps:true});
export const driverModel = mongoose.model('Driver', driverSchema);  