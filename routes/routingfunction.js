import Schema1 from "../storage/structure.js"
export const create=async(req,res)=>
{
    const user=await Schema1.create(req.body);
    res.json(user);
}
export const get=async(req,res)=>
{
    const {id}=req.params;
    const user=await Schema1.findById(id);
    res.json(user);
}
export const getall=async(req,res)=>
{
    const user=await Schema1.find();
    res.json(user);
}
export const update=async (req,res)=>
{
    const {id}=req.params;
    const user=await Schema1.findByIdAndUpdate(id,req.body,{new:true});
    res.json(user);
}
export const delete1=async(req,res)=>
{
   const {id}=req.params;
   const user=await Schema1.findByIdAndDelete(id);
   res.json(user);
}