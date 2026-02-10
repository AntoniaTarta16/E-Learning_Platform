import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const SECRET = process.env.JWT_SECRET;
const EXPIRES_IN = process.env.JWT_EXPIRES_IN;

export function generateToken(user) {
    return jwt.sign(
        { id: user._id, role: user.role, email: user.email },
        SECRET,
        { expiresIn: EXPIRES_IN}
    );
}

export function verifyToken(token) {
    return jwt.verify(token, SECRET);
}
