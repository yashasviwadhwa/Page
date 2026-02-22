import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import FormInput from '../Component/FormInput';
import SubmitButton from '../Component/SubmitButton';

const Login = () => {
    const [isSuccess, setIsSuccess] = useState(false);
    const [serverError, setServerError] = useState(''); // Handle login errors
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: { email: '', password: '' },
        validationSchema: Yup.object({
            email: Yup.string().email('Invalid email address').required('Email is required'),
            password: Yup.string().required('Password is required'),
        }),
        onSubmit: async (values, { setSubmitting }) => {
            setServerError(''); // Reset errors on new attempt
            
            try {
                const response = await fetch("http://localhost:8002/api/v1/users/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(values),
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Invalid email or password");
                }

                // SECURE THE GATE: Use the actual data from your backend
                // Your ApiResponse utility wraps data inside 'data'
                const { accessToken, refreshToken } = result.data;

                if (accessToken && refreshToken) {
                    localStorage.setItem("accessToken", accessToken);
                    localStorage.setItem("refreshToken", refreshToken);

                    setIsSuccess(true);

                    // Redirect after a short delay so they see the success state
                    setTimeout(() => {
                        navigate("/dashboard/create"); 
                    }, 1000);
                } else {
                    throw new Error("Login failed: Tokens missing");
                }

            } catch (error) {
                console.error("Login Error:", error.message);
                setServerError(error.message);
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#0f172a] px-4">
            <form 
                onSubmit={formik.handleSubmit} 
                className="w-full max-w-md bg-[#1e293b] p-8 rounded-2xl border border-slate-800 shadow-2xl"
            >
                <div className='text-center mb-6'>
                    <h2 className="text-white text-3xl font-bold mb-2">
                        {isSuccess ? "Welcome Back! 🎉" : "Login"}
                    </h2>
                    <p className='text-slate-400 font-medium'>
                        {isSuccess ? "Redirecting to your dashboard..." : "Enter your credentials"}
                    </p>
                </div>

                {/* Show Backend Error */}
                {serverError && (
                    <div className="bg-red-500/10 border border-red-500/50 p-3 rounded-lg mb-4 text-center">
                        <p className="text-red-500 text-sm">{serverError}</p>
                    </div>
                )}

                <FormInput
                    label="Email"
                    placeholder="name@company.com"
                    error={formik.errors.email}
                    touched={formik.touched.email}
                    {...formik.getFieldProps('email')}
                />

                <FormInput
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    error={formik.errors.password}
                    touched={formik.touched.password}
                    {...formik.getFieldProps('password')}
                />

                <SubmitButton
                    isLoading={formik.isSubmitting}
                    disabled={isSuccess}
                >
                    {isSuccess ? "Success!" : "Sign In"}
                </SubmitButton>

                <p className='text-slate-400 text-center text-sm mt-6'>
                    Don't have an account? 
                    <span 
                        onClick={() => navigate('/register')} 
                        className='text-indigo-400 cursor-pointer hover:underline ml-1'
                    >
                        Register
                    </span>
                </p>
            </form>
        </div>
    );
};

export default Login;