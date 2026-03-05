import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.DB_STRING)
        console.log("Connected to starwars database")
    } catch (err) {
        console.error(err)
        process.exit(1)
    }
}

export default connectDB;
