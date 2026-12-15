import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Authentication Middleware
 * Verifies the JWT token from either the HttpOnly cookie ("booknest_token")
 * or the "Authorization: Bearer <token>" header.
 */
export const protect = async (req, res, next) => {
  try {
    let token = null;

    // 1. Check HttpOnly cookie first
    if (req.cookies && req.cookies.booknest_token) {
      token = req.cookies.booknest_token;
    }

    // 2. Fallback to Authorization Bearer header (useful for API clients like Thunder Client)
    if (!token && req.headers.authorization?.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No authentication token provided.',
      });
    }

    // 3. Verify JWT signature and expiration
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Identify the authenticated user (without password)
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. User account no longer exists.',
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. Authentication token is invalid or expired.',
    });
  }
};
