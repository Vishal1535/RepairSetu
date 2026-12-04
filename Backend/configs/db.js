import mongoose from "mongoose";
import dns from 'dns'
dns.setServers(['1.1.1.1'])
const ConnecDb=async()=>{
    try {
      await  mongoose.connect(`${process.env.MONGODB_URL}FixNearDB`)
        console.log("DataBase connect Successfully");
        
    } catch (error) {
        console.log("DataBase is not Connect Successfully");
        
    }
}
export default ConnecDb