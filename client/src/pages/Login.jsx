import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { loginUser } from "../api/authServices";

const Login = ()=>{

    const navigate = useNavigate();

    const [formData,setFormData] = useState({
        username:"",
        password:""
    });

    const handleChange = (e)=>{

        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    };



    const handleSubmit = async(e)=>{

        e.preventDefault();

        try {

            const res = await loginUser(formData);

            localStorage.setItem(
                "token",
                res.data.token
            );

            alert("Login Successful");

            navigate("/dashboard");

        } catch (error) {

            console.log(error);

            alert(
                error.response.data.message
            );
        }
    };



    return(
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
            >

                <h1 className="text-3xl font-bold text-center mb-6">
                    Login
                </h1>

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-5"
                />

                <button
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg"
                >
                    Login
                </button>

                <p className="text-center mt-4">

                    New User ?

                    <Link
                        to="/register"
                        className="text-blue-500 ml-1"
                    >
                        Register
                    </Link>

                </p>

            </form>
        </div>
    );
};

export default Login;