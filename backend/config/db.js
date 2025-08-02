import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect("mongodb+srv://kharkarohit851:LOpfiU6jvsfa0ulm@cluster0.pgjngtd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");
}


// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.
