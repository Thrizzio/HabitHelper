import dotenv from 'dotenv';
import app from './app';
import connectDB from './config/db';

dotenv.config();
console.log(process.env.MONGO_URI);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
   try{
    console.log('Connecting to MongoDB...');
    await connectDB();
    console.log("MongoDB connected successfully");

    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    });
    } 
    catch(error){
        console.error(`failed to start server: ${error}`);
        process.exit(1);
    }   
};

process.on('unhandledRejection', (err)=>{
    console.error('Unhandled Rejection:', err);
    process.exit(1);
});

process.on('uncaughtException', (err)=>{
    console.error('Uncaught Exception:', err);
    process.exit(1);
});

startServer();