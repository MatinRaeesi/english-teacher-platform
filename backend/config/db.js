const mongoose = require("mongoose");

const connectDB = async (retries = 5, delayMs = 5000) => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 30000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);

    if (retries > 0) {
      console.log(`Retrying MongoDB connection in ${delayMs / 1000}s... (${retries} attempts left)`);
      setTimeout(() => connectDB(retries - 1, delayMs), delayMs);
    } else {
      console.error("MongoDB connection failed after all retries. Exiting.");
      process.exit(1);
    }
  }
};

// همچنین بعد از اتصال موفق، قطعی‌های بعدی رو هم مانیتور کن
mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB disconnected. Attempting to reconnect...");
});

mongoose.connection.on("reconnected", () => {
  console.log("MongoDB reconnected.");
});

module.exports = connectDB;