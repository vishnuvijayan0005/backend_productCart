import mongoose from "mongoose"
const UserSchema =new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String,
        required:true,
    },
    isActive:{
        type:Boolean
    },
    role: {
    type: String,
    default: "user"
  }
},{timestamps:true});
const User=mongoose.model("User",UserSchema)
export default User