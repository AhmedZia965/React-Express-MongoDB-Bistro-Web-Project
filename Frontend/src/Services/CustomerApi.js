
import axios from "axios";

function getCustomerConfig() {
    return {
        headers: {
            Authorization: `Bearer ${sessionStorage.getItem("customerToken")}`
        }
    };
}

export async function signupAxiosFunction(data) {
    console.log("signupAxiosFunction called", data);
    return await axios.post("https://bistro-backend-i1fg.onrender.com/signup/register", data);
}

export async function loginAxiosFunction(data) {
    console.log("loginAxiosFunction called", data);
    return await axios.post("https://bistro-backend-i1fg.onrender.com/signup/login", data);
}

export async function getCustomerProfileAxiosFunction(id) {
    console.log("getCustomerProfileAxiosFunction called", id);
    return await axios.get(`https://bistro-backend-i1fg.onrender.com/signup/profile/${id}`, getCustomerConfig());
}

export async function updateCustomerProfileAxiosFunction(id, data) {
    console.log("updateCustomerProfileAxiosFunction called", id, data);
    return await axios.put(`https://bistro-backend-i1fg.onrender.com/signup/profile/${id}`, data, getCustomerConfig());
}

export async function getCustomerAddressesAxiosFunction(id) {
    console.log("getCustomerAddressesAxiosFunction called", id);
    return await axios.get(`https://bistro-backend-i1fg.onrender.com/signup/addresses/${id}`, getCustomerConfig());
}

export async function saveCustomerAddressesAxiosFunction(id, addresses) {
    console.log("saveCustomerAddressesAxiosFunction called", id, addresses);
    return await axios.post(
        `https://bistro-backend-i1fg.onrender.com/signup/addresses/${id}`,
        {
            addresses: addresses
        },
        getCustomerConfig()
    );
}

export async function deleteCustomerAddressAxiosFunction(id, addressId) {
    console.log("deleteCustomerAddressAxiosFunction called", id, addressId);
    return await axios.delete(
        `https://bistro-backend-i1fg.onrender.com/signup/addresses/${id}/${addressId}`,
        getCustomerConfig()
    );
}

export async function deleteCustomerAccountAxiosFunction(id) {
    console.log("deleteCustomerAccountAxiosFunction called", id);
    return await axios.delete(
        `https://bistro-backend-i1fg.onrender.com/signup/account/${id}`,
        getCustomerConfig()
    );
}

export async function addFeedbackAxiosFunction(id, data) {
    console.log("addFeedbackAxiosFunction called", id, data);
    return await axios.post(
        `https://bistro-backend-i1fg.onrender.com/signup/feedback/${id}`,
        data,
        getCustomerConfig()
    );
}


export async function updateCustomerPasswordAxiosFunction(id, data) {
    console.log("updateCustomerPasswordAxiosFunction called", id);
    return await axios.put(
        `https://bistro-backend-i1fg.onrender.com/signup/password/${id}`,
        data,
        getCustomerConfig()
    );
}
