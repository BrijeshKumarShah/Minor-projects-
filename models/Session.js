const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  startYear: {
    type: Number,
    required: true
  },
  endYear: {
    type: Number,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Virtual for formatted session name
sessionSchema.virtual('formattedName').get(function() {
  return `${this.startYear}-${this.endYear.toString().slice(2)}`;
});

module.exports = mongoose.model('Session', sessionSchema);