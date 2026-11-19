
import Staff from "../../models/Staff.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export function getStaffLoginController(req, res) {

    const { email, password } = req.query;

    Staff.findOne({ email: email }).then(async (staff) => {

        if (!staff) {
            return res.status(404).json({
                message: "Staff not found"
            });
        }

        if (!await bcrypt.compare(password, staff.password)) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            { id: staff._id, role: "staff", staffRole: staff.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.status(200).json({
            message: "Login successful",
            staffId: staff._id,
            employeeId: staff.id,
            name: staff.name,
            email: staff.email,
            role: staff.role,
            workTime: staff.workTime,
            token: token
        });

    })
    .catch((error) => {

        res.status(500).json({
            message: "Error during staff login",
            error: error.message
        });

    });
}
