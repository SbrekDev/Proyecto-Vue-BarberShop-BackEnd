import colors from "colors";
import mongoose from "mongoose";

export const db = async () => {
    try {
        const db = await mongoose.connect(process.env.MONGO_URI)
        console.log(colors.bgCyan('db connect success'));
        const url = `${db.connection.host}:${db.connection.port}}`
        
    } catch (error) {
        console.log(colors.bgRed(error.message));
        process.exit(1)
    }
}