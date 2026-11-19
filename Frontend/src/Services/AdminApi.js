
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
    return axios.post("http://localhost:3000/admin/login", data);
}

export function getCustomerFeedbackAxiosFunction() {
    console.log("getCustomerFeedbackAxiosFunction called");
    return axios.get("http://localhost:3000/admin/feedback", getAdminConfig());
}

// ================= STAFF FUNCTIONS =================

export function getStaffAxiosFunction() {
    console.log("getStaffAxiosFunction called");
    return axios.get("http://localhost:3000/admin/staff", getAdminConfig());
}

export function addStaffAxiosFunction(data) {
    console.log("addStaffAxiosFunction called", data);
    return axios.post("http://localhost:3000/admin/staff", data, getAdminConfig());
}

export function deleteStaffAxiosFunction(id) {
    console.log("deleteStaffAxiosFunction called", id);
    return axios.delete(`http://localhost:3000/admin/staff/${id}`, getAdminConfig());
}

export function updateStaffAxiosFunction(id, data) {
    console.log("updateStaffAxiosFunction called", id, data);
    return axios.put(`http://localhost:3000/admin/staff/${id}`, data, getAdminConfig());
}

// ================= OFFER FUNCTIONS =================

// Get all offers
export function getOffersAxiosFunction() {
    console.log("getOffersAxiosFunction called");
    return axios.get("http://localhost:3000/admin/offers", getAdminConfig());
}

// Add a new offer
export function addOfferAxiosFunction(data) {
    console.log("addOfferAxiosFunction called", data);
    return axios.post("http://localhost:3000/admin/offers", data, getAdminConfig());
}

// Delete an offer
export function deleteOfferAxiosFunction(id) {
    console.log("deleteOfferAxiosFunction called", id);
    return axios.delete(`http://localhost:3000/admin/offers/${id}`, getAdminConfig());
}
