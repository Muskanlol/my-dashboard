import { Formik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { redirect, useNavigate } from 'react-router-dom';
import { useState } from 'react';

// YUP validation schema
const validationSchema = Yup.object({
  username: Yup.string()
    .trim()
    .required('Username is required')
    .min(4,'username must be atleast 4 characters'),
  password: Yup.string()
    .trim()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

export default function LoginPage() {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState("");
  return (
    <>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-black">
            Sign in to your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <Formik
            initialValues={{ username: '', password: '' }}
            validationSchema={validationSchema}  
            onSubmit={(values, { setSubmitting }) => {
              setTimeout(() => {
                // alert(JSON.stringify(values, null, 2));
                // console.log(values);
                axios.post("https://dummyjson.com/auth/login", values)
                .then(response =>{
                  console.log(response.data)
                  // save access token in session as session storage
                  sessionStorage.setItem( "token",response.data.accessToken);
                  // after succcessful login redirect to 
                  navigate('/dashboard/')
                  

                })
                .catch((err)=>{
                  console.log(err.response);
                  setErrorMsg(err.response.data.errorMsg)
                })
                setSubmitting(false);
              }, 400);
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              isSubmitting,
            }) => (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="username" className="block text-sm/6 font-medium text-black">
                    Username
                  </label>
                  <div className="mt-2">
                    <input
                      id="username"
                      name="username"
                      type="text"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.username}
                      className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-black/50 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                    />
                    {errors.username && touched.username && (
                      <p className="text-red-700 text-sm mt-1">{errors.username}</p>
                    )}
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="password" className="block text-sm/6 font-medium text-black">
                      Password
                    </label>
                  </div>
                  <div className="mt-2">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.password}
                      className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-black outline-1 -outline-offset-1 outline-black/50 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                    />
                    {errors.password && touched.password && (
                      <p className="text-red-700 text-sm mt-1">{errors.password}</p>
                    )}
                  </div>
                </div>


                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Signing in...' : 'Sign in'}
                  </button>

               {
                errorMsg   && <p style={{color: "red", background: "pink", marginTop: "20px"}}>{errorMsg}</p>
               }
                </div>
              </form>
            )}
          </Formik>
        </div>
      </div>
    </>
  );
}