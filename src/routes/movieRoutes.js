import express from "express";

const router = express.Router();

router.get("/", (req,res)=>{
    res.json({message: "get"});
});

router.post("/", (req,res)=>{
    res.json({httpMethod: "post"});
});

router.put("/", (req,res)=>{
    res.json({httpMethod : "get"});
});

router.delete("/", (req,res)=> {
    res.json({httpMethod: "del"});
});


export default router;