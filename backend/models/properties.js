import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
    title:String,
    image:String,
    description:String,
    contact:String,
    reviews:[
        {
            user:String,
            rating:Number,
            comment:String,

        },
    ],
});

const Property = mongoose.model("Property",propertySchema);
export default Property;

