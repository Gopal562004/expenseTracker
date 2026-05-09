import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { registerUser } from "../api/authServices";

const Register = ()=>{

    const navigate = useNavigate();

    const [formData,setFormData] = useState({
        username:"",
        email:"",
        fullname:"",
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

            await registerUser(formData);

            alert("Registration Successful");

            navigate("/");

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
                    Register
                </h1>

                <input
                    type="text"
                    name="fullname"
                    placeholder="Full Name"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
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
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg"
                >
                    Register
                </button>

                <p className="text-center mt-4">

                    Already have account ?

                    <Link
                        to="/"
                        className="text-blue-500 ml-1"
                    >
                        Login
                    </Link>

                </p>

            </form>
        </div>
    );
};

export default Register;