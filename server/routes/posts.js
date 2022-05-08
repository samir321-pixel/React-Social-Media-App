import express from "express";

const router =express.Router();

router.get('/',(req,res)=>{
    req.send("This Works!")
})

export default router;
