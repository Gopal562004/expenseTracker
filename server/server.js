const path = require("path");
require("dotenv").config();
const app = require("./src/app");

const connectDB = require("./src/config/db");

// DATABASE CONNECTION
connectDB();

// SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{

    console.log(
        `Server running on port ${PORT}`
    );
});
