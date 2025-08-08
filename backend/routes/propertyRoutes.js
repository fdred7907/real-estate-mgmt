import Property from "../models/properties.js";

import express from 'express';

const router = express.Router();

//add new property
router.post("/property",async(req,res)=>{
    try {
        const {title,image,description,contact,reviews} = req.body;
        const property = new Property({title,image,description,contact,reviews});
        await property.save();
        res.status(201).json(property);
    } catch (error) {
        res.status(400).json({message:error.message});      
    }
});


//get all properties
router.get("/property", async(req,res)=>{
    try{
        const properties = await Property.find();
        res.json(properties);

    }
    catch (error){
        res.status(500).json({message:error.message});
    }
});

//add review
router.post("/properties/:id/review",async(req,res)=>{
    const {user,rating,comment} = req.body;
    try {
        const property = await Property.findById(req.params.id);
        property.reviews.push({user,rating,comment});
        await property.save();
        res.json(property);
    } catch (error) {
        res.status(400).json({message:error.message});          

    }
});

//delete a property by ID
router.delete("/properties/:id",async(req,res)=>{
    const propertyID = req.params.id;

    try {
        const property = await Property.findByIdAndDelete(propertyID);
        res.json(property);
    } catch (error) {
        res.status(500).json({message:error.message});
    }
});




export default router;