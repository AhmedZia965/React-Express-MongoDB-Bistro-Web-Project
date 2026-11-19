
import Customer from "../../models/customer.js";
import bcrypt from "bcrypt";

export async function updateCustomerPasswordController(req, res) {
    try {
        const { id } = req.params;
        const { currentPassword, newPassword } = req.body;

        if (req.user.id !== id) {
            return res.status(403).json({
                message: "Access forbidden. You can only update your own password."
            });
        }

        const customer = await Customer.findById(id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            currentPassword,
            customer.password
        );

        if (!isPasswordCorrect) {
            return res.status(400).json({
                message: "Current password is incorrect."
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        customer.password = hashedPassword;

        await customer.save();

        return res.status(200).json({
            message: "Password updated successfully"
        });

    } catch (error) {
        console.log("Error updating customer password:", error);

        return res.status(500).json({
            message: "Error updating customer password"
        });
    }
}
