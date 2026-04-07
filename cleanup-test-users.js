const mongoose = require("mongoose");
const connectDatabase = require("./db");
const User = require("./models/user");
const dotenv = require("dotenv");

dotenv.config({ path: "./config/config.env" });

const cleanup = async () => {
  try {
    connectDatabase();
    await new Promise((resolve) => setTimeout(resolve, 2000)); // Wait for connection

    const deleted = await User.deleteMany({ email: /test@gmail\.com/i });
    console.log(`✅ Deleted ${deleted.deletedCount} test users`);

    mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
};

cleanup();
