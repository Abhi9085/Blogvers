import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { login, logout } from "./store/authSlice";

import authApi from "./api/auth.api";

import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";

import { Outlet } from "react-router-dom";

function App() {

    const [loading, setLoading] = useState(true);

    const dispatch = useDispatch();

    useEffect(() => {

        const fetchCurrentUser = async () => {

            try {

                const user = await authApi.getCurrentUser();

                dispatch(login(user));

            } catch (error) {

                dispatch(logout());

            } finally {

                setLoading(false);

            }

        };

        fetchCurrentUser();

    }, [dispatch]);

    if (loading) {

        return <h1>Loading...</h1>;

    }

    return (

        <div className="min-h-screen flex flex-wrap content-between bg-gray-400">

            <div className="w-full block text-center">

                <Header />

                <main>

                    <Outlet />

                </main>

                <Footer />

            </div>

        </div>

    );

}

export default App;