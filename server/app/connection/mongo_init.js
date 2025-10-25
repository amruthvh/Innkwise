'use strict';

const mongoose = require('mongoose');
const config = require('../common/config');
// const logger = require('../common/logger');

const options = {
  appName: config.app_name,
  readPreference: 'secondaryPreferred',
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
  socketTimeoutMS: 30000
};

let innkwiseDB;

function connect() {
  return new Promise((resolve, reject) => {
    try {
      // ✅ Connect to innkwise DB only
      const uri = `${config.mongo.host.base_uri}/innkwise`;
      innkwiseDB = mongoose.createConnection(uri, options);

      innkwiseDB.on('connected', () => {
        // logger.info('✅ MongoDB connected to innkwise');
        resolve();
      });

      innkwiseDB.on('error', (err) => {
        // logger.error('❌ Error connecting to innkwise DB:', err);
        reject(err);
      });
    } catch (err) {
    //   logger.error('❌ Unexpected error connecting to innkwise DB', err);
      reject(err);
    }
  });
}

function disconnect() {
  if (innkwiseDB) {
    innkwiseDB.close();
    logger.info('🔌 MongoDB connection to innkwise closed');
  }
  mongoose.disconnect();
}

// ✅ Export connection and helpers
module.exports = {
  connect,
  disconnect,
  getInnkwiseDB: () => innkwiseDB
};
