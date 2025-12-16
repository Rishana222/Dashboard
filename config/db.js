import mongoose from "mongoose";
export const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://rishana:r4354gfdfv2@sample.lqejjwp.mongodb.net/?appName=sample').then(() => { console.log("Database connected successfully") });
    } catch (error) {
        console.log(error);
    }
}