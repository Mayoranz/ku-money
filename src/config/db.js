
import mongoose from "mongoose";

const connectDB = async () => {
  try {

    const mongoUrI = process.env.MONGO_URI;
    if (!mongoUrI) {
      throw new Error("MONGO_URI is not defined in environment variables");
    }

    const dbName = 'kuMoney';

    // Koneksi ke MongoDB menggunakan URL dari .env
    const conn = await mongoose.connect(mongoUrI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      dbName: dbName,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1); // keluar dari proses jika koneksi gagal
  }
};

export default connectDB;
