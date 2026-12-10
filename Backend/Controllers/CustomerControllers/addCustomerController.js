
import Customer from "../../models/customer.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const customerController = async (req, res) => {
  const { firstName, lastName, email, phone, password } = req.body;

  try {
    const existingPhone = await Customer.findOne({ phone: phone });

    if (existingPhone) {
      return res.status(400).send("Phone number already registered");
    }

    const existingEmail = await Customer.findOne({ email: email });

    if (existingEmail) {
      return res.status(400).send("Email already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newCustomer = new Customer({
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: phone,
      password: hashedPassword,
    });

    await newCustomer.save();

    const token = jwt.sign(
      { id: newCustomer._id, role: "customer" },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(201).json({
      message: "Customer added successfully",
      customerId: newCustomer._id,
      token: token,
      customer: {
        firstName: newCustomer.firstName,
        lastName: newCustomer.lastName,
        email: newCustomer.email,
        phone: newCustomer.phone
      }
    });

  } catch (error) {
    res.status(500).send("Error adding customer: " + error);
  }
};

console.log("UPDATED CUSTOMER REGISTRATION CONTROLLER RUNNING");
