import mongoose from "mongoose";
const Schema1=new mongoose.Schema({
    title:{
        required:true,
        type:String
    },
    description:{
        required:true,
        type:String
    }


})
export default mongoose.model("Schema1",Schema1);
