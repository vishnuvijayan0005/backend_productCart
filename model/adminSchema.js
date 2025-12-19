import mongoose from "mongoose";
const adminSchema =new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    password:{
        type:password,
        required:true
    }
});
module.exports=mongoose.model("admin",adminSchema)