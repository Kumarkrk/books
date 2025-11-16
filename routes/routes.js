import express from 'express';
const router=express.Router();
import { create,delete1,update,get,getall } from './routingfunction.js';
router.post("/",create);
router.get("/",getall);
router.get("/:id",get);
router.put("/:id",update);
router.delete("/:id",delete1);
export default router;