import API from "./axios";

export const loginUser = async (formData) => {
    return await API.post("/auth/login", formData);
};

export const registerUser = async (formData) => {
    return await API.post("/auth/register", formData);
};
