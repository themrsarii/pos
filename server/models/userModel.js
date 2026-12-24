import mongoose from "mongoose"; 

const userSchema = new mongoose.Schema({
    businessName:{
        type: String,
        required : true
    },
    businessType:{
        type: String,
        required : true
    },
    email:{
        type:String,
        required: true
    },
    password:{
        type:String,
        required: true
    },
    phone:{
        type:String,
        required: true
    },
    active:{
        type:Boolean,
        default:false
    }
},{
    timestamps:true
})

export const userModel = mongoose.model("User",userSchema)