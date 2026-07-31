import React, {useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../store/authSlice'
import {Button, Input, Logo} from './index/index'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import authApi from "../api/auth.api";

function Signup() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {register, handleSubmit} = useForm()
    const [error, setError] = useState("")

    const create = async(data) => {
      console.log("Signup Data:", data);
        setError("")
        try {
          const user = await authApi.signup(data);
          dispatch(login(user)); 
          navigate("/");
        } catch (error) {
          setError(
            error?.response?.data?.message || 
            error.message
          );
        }
    };
    return (
        <div className="flex items-center justify-center w-full min-h-[calc(100vh-100px)] py-8 px-4">
          <div className="mx-auto w-full max-w-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-xl rounded-xl p-8 sm:p-10">
            
            {/* Logo Section */}
            <div className="mb-6 flex justify-center">
              <span className="inline-block w-full max-w-20">
                <Logo />
              </span>
            </div>
            
            {/* Header Texts */}
            <h2 className="text-center text-2xl font-bold leading-tight text-gray-900 dark:text-white">
              Create Your Account
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
              Already have an account?&nbsp;
              <Link
                to="/login"
                className="font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 hover:underline transition-all"
              >
                Sign In
              </Link>
            </p>
            
            {/* Error Message Display */}
            {error && (
              <p className="mt-4 text-center text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                {error}
              </p>
            )}
            
            {/* Form Section */}
            <form onSubmit={handleSubmit(create)} className="mt-8">
              <div className="space-y-5">
                <Input 
                    label="Name"
                    placeholder="Enter your name"
                    type="text"
                    {...register("name", {
                        required: true
                    })}
                />
                <Input
                  label="Email" 
                  placeholder="Enter your email"
                  type="email"
                  {...register("email", {
                    required: true,
                    validate: {
                      matchPattern: (value) => 
                        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value) || 
                        "Email address is invalid"
                    }
                  })}
                />
                
                <Input
                  label="Password"
                  placeholder="Enter your password"
                  type="password"
                  {...register("password", {
                    required: true,
                  })}
                />
                
                <div className="pt-2">
                  <Button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors focus:ring-4 focus:ring-indigo-500/50"
                  >
                    Create Account
                  </Button>
                </div>
              </div>
            </form>
            
          </div>
        </div>
    )
}

export default Signup