import mongoose from 'mongoose';

const connectDB = async () => {
    let connected = false;
    
    try {
        await mongoose.connect(process.env.MONGO_URI);
        connected = true;
    } catch (error) {
        connected = false;
    }
    
    return connected;
};

export default connectDB;