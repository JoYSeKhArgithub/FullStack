import React, { useState } from 'react';
import { CheckboxDemo } from './CheckboxDemo';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axiosInstance from '../utils/axiosInstance';

import type { AxiosError } from 'axios';
import { Link, useNavigate } from 'react-router';

const SignUp = () => {

  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [creds, setCreds] = useState({
    username: '',
    fullname: '',
    email: '',
    password: '',
    role: '',
  });


  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: '',
      fullname: '',
      email: '',
      password: '',
      role: ''
    },
    validationSchema: Yup.object({
      username: Yup.string()
        .matches(/^[a-z0-9]+$/, 'Username must contain only lowercase letters and numbers with no spaces')
        .required('Username is required'),
      fullname: Yup.string()
        .matches(/^[A-Za-z\s]+$/, 'Only letters and spaces are allowed')
        .required('Full Name is required'),
      email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
      password: Yup.string()
        .required('Password is required')
        .min(8, 'Password must be at least 8 characters and contain at least a lowercase letter,a uppercase letter,a number and a special character')
        .matches(/^(?=.*[a-z])/, 'Must include a lowercase letter')
        .matches(/^(?=.*[A-Z])/, 'Must include an uppercase letter')
        .matches(/^(?=.*\d)/, 'Must include a number')
        .matches(/^(?=.*[^A-Za-z0-9])/, 'Must include a special character'),
      role: Yup.string()
        .oneOf(['admin', 'coordinator', 'operator', 'guard'], 'Invalid role')
        .required('Role is required')
    }),
    onSubmit: async (values) => {
      try {
        const response = await axiosInstance.post('/api/v1/users/register', values);

        if (response.data?.error) {
          setError(response.data.message);
          return;
        }

        setError(null);
        setSuccess('User registered successfully!');

        setTimeout(() => {
          navigate('/login');
        }, 2000);

      }
      catch (err: unknown) {
        const error = err as AxiosError;

        const responseData = error.response?.data;

        if (responseData && typeof responseData === 'object' && 'message' in responseData) {
          setError((responseData as { message: string }).message);
        } else if (typeof responseData === 'string') {

          const match = responseData.match(/<pre>Error: (.*?)<br>/);
          const extractedMessage = match ? match[1] : null;

          if (extractedMessage) {
            setError(extractedMessage);
          } else {
            setError('An unexpected server error occurred.');
          }
        } else {
          setError('An unexpected error occurred. Please try again later.');
        }
      }

    },
  });



  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="bg-gray-900 rounded-lg shadow-lg w-full max-w-md p-6">
        <div className="mb-4">
          <h2 className="text-xl text-white font-semibold">Register</h2>
          <p className="text-sm text-gray-400">Create an account to continue</p>
        </div>

        <form onSubmit={formik.handleSubmit}>

          <label htmlFor="username" className="block text-white text-sm font-medium mb-1">
            Username
          </label>
          <input
            name="username"
            id="username"
            type="text"
            placeholder="Enter your username"
            className="w-full px-3 py-2 border border-gray-700 rounded-md mb-1 bg-gray-800 text-white"
            value={formik.values.username}
            onChange={(e) => {
              formik.handleChange(e);
              setCreds({ ...creds, username: e.target.value })
            }}
            onBlur={formik.handleBlur}
          />
          {formik.touched.username && formik.errors.username && (
            <p className="text-sm text-red-500 mb-2">{formik.errors.username}</p>
          )}


          <label htmlFor="fullname" className="block text-white text-sm font-medium mb-1">
            Full Name
          </label>
          <input
            name="fullname"
            id="fullname"
            type="text"
            placeholder="Enter your full name"
            className="w-full px-3 py-2 border border-gray-700 rounded-md mb-1 bg-gray-800 text-white"
            value={formik.values.fullname}
            onChange={(e) => {
              formik.handleChange(e);
              setCreds({ ...creds, fullname: e.target.value })
            }}
            onBlur={formik.handleBlur}
          />
          {formik.touched.fullname && formik.errors.fullname && (
            <p className="text-sm text-red-500 mb-2">{formik.errors.fullname}</p>
          )}


          <label htmlFor="email" className="block text-white text-sm font-medium mb-1">
            Email
          </label>
          <input
            name="email"
            id="email"
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 border border-gray-700 rounded-md mb-1 bg-gray-800 text-white"
            value={formik.values.email}
            onChange={(e) => {
              formik.handleChange(e);
              setCreds({ ...creds, email: e.target.value })
            }}
            onBlur={formik.handleBlur}
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-sm text-red-500 mb-2">{formik.errors.email}</p>
          )}


          <label htmlFor="role" className="block text-white text-sm font-medium mb-1">
            Role
          </label>
          <select
            name="role"
            id="role"
            className="w-full px-3 py-2 border border-gray-700 rounded-md mb-1 bg-gray-800 text-white"
            value={formik.values.role}
            onChange={(e) => {
              formik.handleChange(e);
              setCreds({ ...creds, role: e.target.value });
            }}
            onBlur={formik.handleBlur}
          >
            <option value="" disabled>Select a role</option>
            <option value="admin">Admin</option>
            <option value="coordinator">Coordinator</option>
            <option value="operator">Operator</option>
            <option value="guard">Guard</option>
          </select>

          {formik.touched.role && formik.errors.role && (
            <p className="text-sm text-red-500 mb-2">{formik.errors.role}</p>
          )}



          <label htmlFor="password" className="block text-white text-sm font-medium mb-1">
            Password
          </label>
          <input
            name="password"
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            className="w-full px-3 py-2 border border-gray-700 rounded-md mb-1 bg-gray-800 text-white"
            value={formik.values.password}
            onChange={(e) => {
              formik.handleChange(e);
              setCreds({ ...creds, password: e.target.value })
            }}
            onBlur={formik.handleBlur}
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-sm text-red-500 mb-2">{formik.errors.password}</p>
          )}


          <div className="my-3">
            <CheckboxDemo
              uniqueId="show-password-checkbox"
              setShowPassword={setShowPassword}
              label="Show Password"
            />
          </div>


          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
          {success && <p className="text-green-500 text-sm mb-2">{success}</p>}

          <div className="flex justify-end mt-4">
            <button
              type="submit"
              className="bg-white text-black px-4 py-2 rounded-md hover:bg-gray-200 transition"
            >
              Register
            </button>
            <Link
              to="/login"
              onClick={() => {
                setCreds({
                  username: "",
                  fullname: "",
                  email: "",
                  password: "",
                  role: ""
                });
                formik.resetForm();
              }}>
              <button
                type="button"
                className="border border-gray-600 text-white px-4 py-2 rounded-md"
              >

                Login

              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
