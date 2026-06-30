import mongoose from "mongoose";

export async function dbConnect(){
    try{
        mongoose.connect(process.env.MONGO_URL!)
        const connection =mongoose.connection
        connection.on('connected',()=>{
            console.log("MongoDb Connected");
        })
        connection.on('error',(error)=>{
            console.log("MongoDb Connection failed please check why something went wrong",error);
            process.exit(1)
            
        })
    }catch(error){
        console.log("something went wrong in connectiong to database",error);
    }
}