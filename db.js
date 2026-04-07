const mongoose = require("mongoose");

const connectDatabase = () => {
  const connectWithRetry = async (retries = 3) => {
    for (let i = 0; i < retries; i++) {
      try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log(
          `MongoDB Database connected with HOST: ${mongoose.connection.host}`,
        );
        return;
      } catch (err) {
        console.log(
          `MongoDB connection attempt ${i + 1} failed: ${err.message}`,
        );
        if (i === retries - 1) {
          console.error(
            "Failed to connect to MongoDB after all retries. Exiting.",
          );
          process.exit(1);
        }
        console.log(
          `Retrying in 5 seconds... (${retries - i - 1} attempts left)`,
        );
        await new Promise((resolve) => setTimeout(resolve, 5000));
      }
    }
  };

  connectWithRetry();
};

module.exports = connectDatabase;
