
import Staff from "../../models/Staff.js";
import bcrypt from "bcrypt";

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

        res.status(200).json({
            message: "Login successful",
            staffId: staff._id,
            email: staff.email
        });

    })
    .catch((error) => {

        res.status(500).json({
            message: "Error during staff login",
            error: error.message
        });

    });
}
