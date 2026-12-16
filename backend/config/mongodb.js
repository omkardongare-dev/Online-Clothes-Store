import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB Connected");

        mongoose.connection.on("connected", () => {
            console.log("MongoDB Connected Successfully");
        });

    } catch (error) {
        console.log("DB Connection Error:", error.message);
        process.exit(1);
    }
};

export default connectDB;