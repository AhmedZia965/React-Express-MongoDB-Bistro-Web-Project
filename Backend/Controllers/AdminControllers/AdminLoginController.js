
import Admin from "../../models/admin.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function adminLogin(req, res) {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({
            email: email.trim().toLowerCase()
        });

        if (!admin || !await bcrypt.compare(password, admin.password)) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: admin._id, role: "admin" },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.status(200).json({
            message: "Admin login successful",
            token: token
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error"
        });
    }
}
