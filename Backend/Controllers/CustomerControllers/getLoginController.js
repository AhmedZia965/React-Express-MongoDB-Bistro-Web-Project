
import Customer from "../../models/customer.js";
import bcrypt from "bcrypt";
import { generateToken } from "../../utils/tokens.js";

export const customerLoginController = (req, res) => {
  const { phone, password } = req.body;

  Customer.findOne({ phone: phone })
    .then(async (customer) => {
      if (customer && await bcrypt.compare(password, customer.password)) {

        const token = generateToken(customer._id, "customer");

        res.status(200).json({
          message: "Login successful",
          customerId: customer._id,
          token: token,
          customer: {
            firstName: customer.firstName,
            lastName: customer.lastName,
            email: customer.email,
            phone: customer.phone
          }
        });

      } else {
        res.status(401).send("Invalid phone number or password");
      }
    })
    .catch((error) => {
      res.status(500).send("Error logging in: " + error);
    });
};
