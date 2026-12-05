
import axios from "axios";

function getAdminConfig() {
    return {
        headers: {
            Authorization: `Bearer ${sessionStorage.getItem("adminToken")}`
        }
    };
}

export function adminLoginAxiosFunction(data) {
    console.log("adminLoginAxiosFunction called", data);
    return axios.post("https://bistro-backend-i1fg.onrender.com/admin/login", data);
}

export function getCustomerFeedbackAxiosFunction() {
    console.log("getCustomerFeedbackAxiosFunction called");
    return axios.get("https://bistro-backend-i1fg.onrender.com/admin/feedback", getAdminConfig());
}

// ================= STAFF FUNCTIONS =================

export function getStaffAxiosFunction() {
    console.log("getStaffAxiosFunction called");
    return axios.get("https://bistro-backend-i1fg.onrender.com/admin/staff", getAdminConfig());
}

export function addStaffAxiosFunction(data) {
    console.log("addStaffAxiosFunction called", data);
    return axios.post("https://bistro-backend-i1fg.onrender.com/admin/staff", data, getAdminConfig());
}

export function deleteStaffAxiosFunction(id) {
    console.log("deleteStaffAxiosFunction called", id);
    return axios.delete(`https://bistro-backend-i1fg.onrender.com/admin/staff/${id}`, getAdminConfig());
}

export function updateStaffAxiosFunction(id, data) {
    console.log("updateStaffAxiosFunction called", id, data);
    return axios.put(`https://bistro-backend-i1fg.onrender.com/admin/staff/${id}`, data, getAdminConfig());
}

// ================= OFFER FUNCTIONS =================

// Get all offers
export function getOffersAxiosFunction() {
    console.log("getOffersAxiosFunction called");
    return axios.get("https://bistro-backend-i1fg.onrender.com/admin/offers", getAdminConfig());
}

// Add a new offer
export function addOfferAxiosFunction(data) {
    console.log("addOfferAxiosFunction called", data);
    return axios.post("https://bistro-backend-i1fg.onrender.com/admin/offers", data, getAdminConfig());
}

// Delete an offer
export function deleteOfferAxiosFunction(id) {
    console.log("deleteOfferAxiosFunction called", id);
    return axios.delete(`https://bistro-backend-i1fg.onrender.com/admin/offers/${id}`, getAdminConfig());
}
