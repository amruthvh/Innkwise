'use strict';

const mongoose = require('mongoose');
const { getInnkwiseDB } = require('../connection/mongo_init'); // innkwise connection
const Schema = mongoose.Schema;

const collectionName = 'users';

// Registration schema
const RegisterSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile_no: { type: String, required: true },
  platform: { type: String, required: true },
  creator_type: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  toObject: { virtuals: true },
  toJSON: { virtuals: true }
});

// Static method to upsert by email
RegisterSchema.statics.upsertUser = async function(data = {}) {
  const filter = { email: data.email };
  const update = { $set: data };
  const options = { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true };

  return this.findOneAndUpdate(filter, update, options);
};

/**
 * Get the Register model after DB connection
 */
function getRegisterModel() {
  const innkwiseDB = getInnkwiseDB();
  if (!innkwiseDB) throw new Error('MongoDB not connected yet. Call connect() first.');
  return innkwiseDB.model(collectionName, RegisterSchema, collectionName);
}

/**
 * Dynamic function to register user
 */
async function registerUser(data) {
  const Register = getRegisterModel();
  return Register.upsertUser(data);
}

// Export model getter and dynamic function
module.exports = {
  getRegisterModel,
  registerUser
};
