  import React, { useState } from 'react'
  import { useFormik } from 'formik'
  import * as Yup from 'yup'
  import { useNavigate } from 'react-router-dom'
  import FormInput from '../Component/FormInput'
  import SubmitButton from '../Component/SubmitButton'

  const Register = () => {
    const [isSuccess, setIsSuccess] = useState(false)
    const [serverError, setServerError] = useState('')
    const navigate = useNavigate()

    const formik = useFormik({
      initialValues: {
        fullName: '',
        email: '',
        password: '',
      },
      validationSchema: Yup.object({
        fullName: Yup.string()
          .min(2, 'Name is too short')
          .required('Full name is required'),
        email: Yup.string()
          .email('Invalid email address')
          .required('Email is required'),
        password: Yup.string()
          .min(8, 'Password must be at least 8 characters')
          .required('Password is required'),
      }),
      onSubmit: async (values, { setSubmitting }) => {
        setServerError('')

        try {
          const response = await fetch(
            "http://localhost:8002/api/v1/users/register",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(values),
            }
          )

          const result = await response.json()
            console.log(` result ${result.accessToken}`)
          if (!response.ok) {
            throw new Error(result.message || "Registration failed")
          }


          console.log(` result ${result}`)
          localStorage.setItem("accessToken", result.accessToken)
          localStorage.setItem("refreshToken", result.refreshToken)

          setIsSuccess(true)

          setTimeout(() => {
            navigate('/dashboard/create')
          }, 1000)

        } catch (error) {
          console.error("Registration Error:", error.message)
          setServerError(error.message)
        } finally {
          setSubmitting(false)
        }
      },
    })

    return (
      <div className='min-h-screen flex justify-center items-center bg-[#0f172a] px-4'>
        <form
          onSubmit={formik.handleSubmit}
          className='w-full max-w-md bg-[#1e293b] p-8 rounded-2xl border border-slate-800 shadow-2xl'
        >
          <div className='text-center'>
            <h2 className="text-white text-3xl font-bold mb-2">
              {isSuccess ? "Welcome! 🎉" : "Join Us"}
            </h2>
            <p className='text-slate-400 text-sm mb-6'>
              {isSuccess
                ? "Setting up your dashboard..."
                : "Create your account to get started"}
            </p>
          </div>

          {/* 🔴 Server Error */}
          {serverError && (
            <p className="text-red-500 text-sm text-center mb-4">
              {serverError}
            </p>
          )}

          {/* Full Name */}
          <FormInput
            label="Full Name"
            placeholder="John Doe"
            error={formik.errors.fullName}
            touched={formik.touched.fullName}
            {...formik.getFieldProps('fullName')}
          />

          {/* Email */}
          <FormInput
            label="Email"
            placeholder="john@example.com"
            error={formik.errors.email}
            touched={formik.touched.email}
            {...formik.getFieldProps('email')}
          />

          {/* Password */}
          <FormInput
            label="Password"
            type="password"
            placeholder="••••••••"
            error={formik.errors.password}
            touched={formik.touched.password}
            {...formik.getFieldProps('password')}
          />

          <SubmitButton isLoading={formik.isSubmitting}>
            {isSuccess ? "Success!" : "Create Account"}
          </SubmitButton>

          <p className='text-slate-400 text-center text-sm mt-6'>
            Already have an account?
            <span
              onClick={() => navigate('/login')}
              className='text-indigo-400 cursor-pointer hover:underline ml-1'
            >
              Login
            </span>
          </p>
        </form>
      </div>
    )
  }

  export default Register