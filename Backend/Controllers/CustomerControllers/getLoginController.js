
import Customer from "../../models/customer.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const customerLoginController = (req, res) => {
  const { phone, password } = req.body;

  Customer.findOne({ phone: phone })
    .then(async (customer) => {
      if (customer && await bcrypt.compare(password, customer.password)) {

        const token = jwt.sign(
          { id: customer._id, role: "customer" },
          process.env.JWT_SECRET,
          { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.status(200).json({
          message: "Login successful",
          customerId: customer._id,
          token: token
        });

      } else {
        res.status(401).send("Invalid phone number or password");
      }
    })
    .catch((error) => {
      res.status(500).send("Error logging in: " + error);
    });
};
