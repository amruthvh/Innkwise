const config = {
  app_name: "innkwise-app",

  mongo: {
    host: {
      // Base URI (no DB name here)
      base_uri: "mongodb://127.0.0.1:27017",
      // Full URI (optional, for direct use)
      uri: "mongodb://127.0.0.1:27017/innkwise"
    }
  },

  servers: [
    { name: "app-server", type: "app", port: 3001 }
  ],

  env: process.env.NODE_ENV || "development"
};

module.exports = config;
