import mongoose from "mongoose";
const conectarBD = async() => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Conectado correctamente");
    }catch(error){
        console.error("Error al conectar MongoDB: ",error.message);
        throw error;
    }
}
export default conectarBD;