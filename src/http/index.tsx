import axios from "axios";

const requestApisv1 = axios.create({
    baseURL: 'http://localhost:8000/api/v1/'
});

const requestApisv2 = axios.create({
    baseURL: 'http://localhost:8000/api/v2/'
});

export default requestApisv2;