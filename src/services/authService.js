import API from "./api";

export const login = (data) => {
  return API.post("/users/sign_in", {
                    user: {
                    email: data.email,
                    password: data.password,
                    },}
                );
};

export const logout = () => {
  localStorage.removeItem("token");
};