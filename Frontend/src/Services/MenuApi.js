
import axios from "axios";

// Return Staff Authorization Header
function getStaffAuthHeader() {
    const token = sessionStorage.getItem('staffToken')

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
}

// Get all menu items (Public)
export async function getMenuAxiosFunction() {
    console.log("getMenuAxiosFunction called");
    return await axios.get("http://localhost:3000/menu");
}

// Add a menu item (Staff)
export async function addMenuAxiosFunction(data) {
    console.log("addMenuAxiosFunction called", data);
    return await axios.post("http://localhost:3000/menu", data, getStaffAuthHeader());
}

// Update a menu item (Staff)
export async function updateMenuAxiosFunction(id, data) {
    console.log("updateMenuAxiosFunction called", id, data);
    return await axios.put(`http://localhost:3000/menu/${id}`, data, getStaffAuthHeader());
}

// Delete a menu item (Staff)
export async function deleteMenuAxiosFunction(id) {
    console.log("deleteMenuAxiosFunction called", id);
    return await axios.delete(`http://localhost:3000/menu/${id}`, getStaffAuthHeader());
}
