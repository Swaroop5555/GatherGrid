import mongoose from "mongoose";

let connectionPromise;

const connectDB = async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI environment variable is not configured.");
    }

    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.MONGO_URI)
            .then((connection) => {
                console.log(`MongoDB Connected: ${connection.connection.host}`);
                return connection;
            })
            .catch((error) => {
                connectionPromise = null;
                console.error("MongoDB Connection Failed:", error.message);
                throw error;
            });
    }

    return connectionPromise;
};

export default connectDB;
