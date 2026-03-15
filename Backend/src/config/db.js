import mongoose from "mongoose";
const connectToDb = async () => {
    try {
         await mongoose.connect(process.env.MOGO_URL);
         console.log("connect db successfully ✅✅ ");
    } catch (error) {
        console.log(error);
        process.exit(1)
    }
}
export default connectToDb;