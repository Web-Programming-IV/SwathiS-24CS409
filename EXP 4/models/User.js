import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

/**
 * User Schema for BookNest student accounts.
 * Stored in the "users" collection inside the "booknest" database.
 */
const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required.'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters long.'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required.'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address.',
      ],
    },
    password: {
      type: String,
      required: [true, 'Password is required.'],
      minlength: [6, 'Password must be at least 6 characters long.'],
      // Exclude password from default query results
      select: false,
    },
    collegeName: {
      type: String,
      required: [true, 'College name is required.'],
      trim: true,
      minlength: [2, 'College name must be at least 2 characters long.'],
    },
  },
  {
    timestamps: true,
    collection: 'users',
  }
);

/**
 * Hash the plain-text password using bcryptjs before saving to MongoDB.
 */
userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

/**
 * Compare a candidate plain-text password against the stored bcrypt hash.
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

/**
 * Ensure password and internal version key are never serialized in JSON responses.
 */
userSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.password;
    delete ret.__v;
    return ret;
  },
});

const User = mongoose.model('User', userSchema);

export default User;
