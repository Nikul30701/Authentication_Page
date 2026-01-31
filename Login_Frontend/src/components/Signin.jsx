import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Signin = () => {
    const navigate = useNavigate()
    const [credentials, setCredentials] = useState({
        username: "",
        password: "",
    });

    const handleChanges = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => { // Added async
        e.preventDefault();
        try {
            // await lagana zaroori hai
            const res = await axios.post("http://127.0.0.1:8000/api/token/", credentials);
            
            console.log("Login Successfull", res.data);
            
            // Tokens save ho rahe hain
            localStorage.setItem("access_token", res.data.access);
            localStorage.setItem("refresh_token", res.data.refresh);
            
            alert("Welcome back!");
            // navigate("/dashboard"); 
        } catch (error) {
            console.error("Login Failed", error.response?.data || error.message);
            alert("Invalid Username or Password");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-extrabold text-amber-500">Sign In</h1>
                    <p className="text-gray-500 mt-2">Enter your credentials to access your account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                        <input 
                            type="text" 
                            name="username" 
                            placeholder="Enter your username" 
                            value={credentials.username} 
                            onChange={handleChanges} 
                            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input 
                            type="password" 
                            name="password" 
                            placeholder="••••••••" 
                            value={credentials.password} 
                            autoComplete='off'
                            onChange={handleChanges} 
                            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-duration-300 transform hover:-translate-y-0.5"
                    >
                        Sign In
                    </button>
                </form>

                <p className="text-center text-sm text-gray-600 mt-6">
                    Don't have an account? <Link to="/signup" className="text-amber-600 cursor-pointer font-semibold">Sign Up</Link>
                </p>
            </div>
        </div>
    );
};

export default Signin;