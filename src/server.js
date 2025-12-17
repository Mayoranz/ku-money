// src/server.js
import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5000;

// Jalankan koneksi ke database
connectDB();
app.get('/', (req, res) => {
  res.send('🚀 Server is running and connected to MongoDB!');
}); 


// Jalankan server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
