import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Generates a signed JWT containing only the user's ID in the payload.
 * Never exposes the JWT_SECRET outside the backend.
 */
function generateToken(userId, expiresIn = '1d') {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret === 'your_secret_key') {
    throw new Error('JWT_SECRET is not configured in environment variables.');
  }

  return jwt.sign({ id: userId }, secret, { expiresIn });
}

/**
 * @desc    Register a new student account
 * @route   POST /api/auth/register
 * @access  Public
 */
export const registerUser = async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword, collegeName } = req.body || {};

    // 1. Validate all required fields
    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !password ||
      !confirmPassword ||
      !collegeName?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'All fields (fullName, email, password, confirmPassword, collegeName) are required.',
      });
    }

    // 2. Validate email format
    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.',
      });
    }

    // 3. Check password length
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    // 4. Check whether password and confirmPassword match
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Password and Confirm Password do not match.',
      });
    }

    // 5. Reject duplicate email addresses
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists.',
      });
    }

    // 6. Create user (User model pre-save hook hashes password with bcryptjs)
    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      collegeName: collegeName.trim(),
    });

    // 7. Return success response without password
    return res.status(201).json({
      success: true,
      message: 'Account created successfully! Please log in to continue.',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        collegeName: user.collegeName,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists.',
      });
    }
    if (error.name === 'ValidationError') {
      const msg = Object.values(error.errors)
        .map((e) => e.message)
        .join(' ');
      return res.status(400).json({ success: false, message: msg });
    }
    return res.status(500).json({
      success: false,
      message: 'Server error during registration. Please try again.',
    });
  }
};

/**
 * @desc    Authenticate student and return JWT token + HttpOnly cookie
 * @route   POST /api/auth/login
 * @access  Public
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password, rememberMe = false } = req.body || {};

    // 1. Validate email and password
    if (!email?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email address and password.',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.',
      });
    }

    // 2. Find user by email and explicitly include hashed password for comparison
    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    // 3. Compare submitted password with hashed password using bcryptjs
    const isPasswordMatch = await user.matchPassword(password);
    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    // 4. Generate JWT token
    const expiresIn = rememberMe ? '7d' : '1d';
    const token = generateToken(user._id, expiresIn);

    // 5. Store JWT in an HttpOnly cookie (and return token for API clients)
    res.cookie('booknest_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: rememberMe ? 7 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000,
    });

    // 6. Return basic user details without password
    return res.status(200).json({
      success: true,
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        collegeName: user.collegeName,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error during login. Please try again.',
    });
  }
};

/**
 * @desc    Get currently authenticated student's profile
 * @route   GET /api/auth/me
 * @access  Private (requires valid JWT)
 */
export const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: {
      id: req.user._id,
      fullName: req.user.fullName,
      email: req.user.email,
      collegeName: req.user.collegeName,
      createdAt: req.user.createdAt,
    },
  });
};

/**
 * @desc    Clear authentication cookie on logout
 * @route   POST /api/auth/logout
 * @access  Public
 */
export const logoutUser = (_req, res) => {
  res.clearCookie('booknest_token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  });

  return res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
};
