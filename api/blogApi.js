import axiosClient from "./axiosClient";

const blogApi = {
    get: (params) => {
        const url = '/diary';
        return axiosClient.get(url, { params })
    },
    getById: (id) => {
        const url = `/diary/${id}`;
        return axiosClient.get(url)
    },
    getByCategoryId: (id, params) => {
        const url = `/diary/category/${
            id}`;
        return axiosClient.get(url, params)
    }
}
export default blogApi;
