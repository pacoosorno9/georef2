const { Schema, model } = require('mongoose');
const Counter = require('./Counter');

const UserSchema = new Schema(
  {
    id:       { type: Number, unique: true, index: true },
    name:     { type: String, required: true, trim: true },
    username: { type: String, required: true, trim: true, lowercase: true, unique: true },
    password: { type: String, required: true }
  },
  {
    timestamps: false,
    versionKey: false,
    toJSON: {
      transform(_doc, ret) {
        delete ret._id;
        return ret;
      }
    }
  }
);

UserSchema.pre('save', async function (next) {
  if (!this.isNew || this.id != null) return next();
  try {
    const counter = await Counter.findByIdAndUpdate(
      'users',
      { $inc: { seq: 1 } },
      { upsert: true, new: true }
    );
    this.id = counter.seq;
    next();
  } catch (err) {
    next(err);
  }
});

module.exports = model('User', UserSchema);
