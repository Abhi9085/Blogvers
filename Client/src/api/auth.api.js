import api from "./api";

class AuthApi {

    async signup(data) {

        const response = await api.post(
            "/auth/register",
            data
        );

        return response.data.data;
    }

    async login(data) {

        const response = await api.post(
            "/auth/login",
            data
        );

        return response.data.data;
    }

    async logout() {

        const response = await api.post(
            "/auth/logout"
        );

        return response.data.data;
    }

    async getCurrentUser() {

        const response = await api.get(
            "/auth/me"
        );

        return response.data.data;
    }

}

export default new AuthApi();