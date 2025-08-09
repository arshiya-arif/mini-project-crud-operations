import mongoose from 'mongoose';

const userSchema=mongoose.Schema({
    name:String,
    username:String,
    age:Number,
    email:String,
    password:String,
    post:[{
        type:mongoose.Schema.Types.ObjectId, ref:"post"}],
})
const userModel=mongoose.model("user",userSchema);
export default userModel;