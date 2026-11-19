
import Staff from "../../models/staff.js";
import bcrypt from "bcrypt";

export const addStaff = async (req, res) => {
    try {
        const staffData = { ...req.body };

        // Check if a Manager already exists
        if (staffData.role === "Manager") {
            const existingManager = await Staff.findOne({ role: "Manager" });

            if (existingManager) {
                return res.status(400).json({
                    message: "A Manager already exists. Only one Manager is allowed."
                });
            }
        }

        staffData.password = await bcrypt.hash(staffData.password, 12);

        const staff = await Staff.create(staffData);
        res.status(201).json(staff);

    } catch (error) {
        if (error.code === 11000) {

            if (error.keyPattern?.role) {
                return res.status(400).json({
                    message: "A Manager already exists. Only one Manager is allowed."
                });
            }

            return res.status(400).json({
                message: "This Staff ID already exists"
            });
        }

        res.status(500).json({ message: error.message });
    }
};
