
import Customer from "../../models/customer.js";

export const getCustomerAddressesController = (req, res) => {
  const { id } = req.params;

  if (req.user.id !== id) {
    return res.status(403).json({
      message: "Access forbidden. You can only access your own addresses."
    });
  }

  Customer.findById(id)
    .then((customer) => {
      if (customer) {
        res.status(200).json(customer.addresses || []);
      } else {
        res.status(404).send("Customer not found");
      }
    })
    .catch((error) => {
      res.status(500).send("Error retrieving addresses: " + error);
    });
};
