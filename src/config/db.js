const mongoose = require("mongoose");

function connectToDB() {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

    if (!mongoUri) {
        console.log("MongoDB URI is not defined");
        process.exit(1);
    }

    mongoose.connect(mongoUri)
        .then(() => {
            console.log("Server is connected to DB");
        })
        .catch((err) => {
            console.log("Error connecting to DB:", err.message);
            process.exit(1);
        });
}

module.exports = connectToDB;