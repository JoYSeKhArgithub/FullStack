import mongoose from "mongoose";

const connectDb = async () =>{
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGO_URL!);
        console.log(`Mongodb connected successfully and the connection host is ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log(`Mongodb Connection Error ${error}`);
        process.exit(1)
    }
}

export default connectDb;