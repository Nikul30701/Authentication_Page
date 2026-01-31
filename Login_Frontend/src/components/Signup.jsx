import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';


const Signup = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        gender: "M", 
        password: "",
        confirm_password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // End mein '/' lagana na bhoolein (Django best practice)
            const res = await axios.post("http://127.0.0.1:8000/api/users/", formData);
            
            console.log("Signup Successful", res.data);
            alert("Signup Successful! Now you can login.");
            navigate('/');
        } catch (error) {
            console.error("Signup Failed", error.response?.data || error.message);
            // DRF errors ko handle karne ka smart tareeka
            const errorData = error.response?.data;
            const errorMsg = errorData 
                ? Object.entries(errorData).map(([key, val]) => `${key}: ${val}`).join("\n") 
                : "Something went wrong!";
            alert(errorMsg);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-extrabold text-amber-500">Create Account</h1>
                    <p className="text-gray-500 mt-2">Join us by filling out the details below</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                        <input 
                            type="text" 
                            name="username" 
                            placeholder="Enter your name" 
                            value={formData.username} onChange={handleChange}
                            className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="abc@gmail.com" 
                            value={formData.email} onChange={handleChange}
                            className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                        <select 
                            name="gender" value={formData.gender} onChange={handleChange}
                            className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                        >
                            <option value="M">Male</option>
                            <option value="F">Female</option>
                            <option value="O">Others</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input 
                                type="password" 
                                name="password" 
                                placeholder="••••••••" 
                                value={formData.password} 
                                onChange={handleChange}
                                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                                required
                                autoComplete='off'
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm</label>
                            <input 
                                type="password" name="confirm_password" placeholder="••••••••" 
                                value={formData.confirm_password} 
                                onChange={handleChange}
                                className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                                required
                                autoComplete='off'
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-lg shadow-md transition duration-300 mt-4"
                    >
                        Sign Up
                    </button>
                </form>

            <p className="text-center text-sm text-gray-600 mt-6">
                Already have an account? <Link to="/" className="text-amber-600 cursor-pointer font-semibold">Log In</Link>
            </p>
            </div>
        </div>
    );
};

export default Signup;