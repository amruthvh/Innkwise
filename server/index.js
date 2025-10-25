'use strict';

const express = require("express");
const cors = require('cors')
const config = require("./app/common/config");
const { connect } = require("./app/connection/mongo_init"); // inno-wise connection

(async () => {
  try {
    // 1️⃣ Connect to MongoDB via your mongo_init
    await connect();
    console.log("✅ MongoDB connected (via mongo_init)");

    // 2️⃣ Start servers based on config
    config.servers.forEach(serverConfig => {
      const app = express();
      app.use(express.json()); // parse JSON

      // ✅ Enable CORS before routes
      app.use(cors({
        origin: '*', // or specify your frontend origin like 'http://localhost:3000'
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization']
      }));

      // 3️⃣ Load controller files for this server
      if (serverConfig.type === "app") {
        require("./app/controller/userRegistration")(app); // pass app to controller
      }

      app.listen(serverConfig.port, () => {
        console.log(`🚀 Server '${serverConfig.name}' running on port ${serverConfig.port}`);
      });
    });

  } catch (err) {
    console.error("❌ Failed to connect to MongoDB:", err.message);
    process.exit(1); // stop app if DB connection fails
  }
})();
