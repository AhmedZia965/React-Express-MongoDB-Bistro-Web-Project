import Staff from "../../models/staff.js";
import bcrypt from "bcrypt";
import { generateToken } from "../../utils/tokens.js";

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

        const token = generateToken(staff._id, "staff", staff.role);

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