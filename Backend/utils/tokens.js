import jwt from "jsonwebtoken";

export const generateToken = (userId, role, staffRole) => {

    const payload = { id: userId, role: role };

    if (staffRole) {
        payload.staffRole = staffRole;
    }

    return jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );
};