import mongoose from 'mongoose';

const connectionDB = function(url){
    mongoose.connect(url, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log("Connected to DB"))
.catch((err)=>console.log(err))
};


export {connectionDB}

