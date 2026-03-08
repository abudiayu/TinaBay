import axios from "axios";

const axiosInstance = axios.create({
    // baseURL:"http://127.0.0.1:5001/tina-bay/us-central1/api",
    //Deployed on render or for with out Credit Card
    baseURL: "https://tinaback-api.onrender.com/",
    
})

export {axiosInstance};