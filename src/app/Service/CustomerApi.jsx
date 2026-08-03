import axios from "axios";

const API= axios.create(
    {
            baseURL: "http://localhost:5000/api/Customer",
            

    }

)
export default API;