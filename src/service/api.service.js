// import axios from "axios";
import axios from "../service/axios.custom.js";

const createUserapi = (fullName, email, password, phone) => {
    // const userData = "http://localhost:8080/api/v1/user";
    const userData = "/api/v1/user";

    const data = {
        fullName: fullName,
        email: email,
        password: password,
        phone: phone,
    };
    return axios.post(userData, data);
};
const fetchAlluser = () => {
    const userData = "/api/v1/user";
    return axios.get(userData);
};
export { createUserapi, fetchAlluser };
