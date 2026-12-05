
import axios from "axios";

export function staffLoginAxiosFunction(email, password) {
    console.log("staffLoginAxiosFunction called", { email: email });

    return axios.get("https://bistro-backend-i1fg.onrender.com/staff/login", {
        params: {
            email: email,
            password: password
        }
    });
}
