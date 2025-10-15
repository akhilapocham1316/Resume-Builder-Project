import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik';
import * as Yup from "yup";

const LoginPage = () => {

    const nav = useNavigate();

    const formik = useFormik({
        initialValues: {
            email: "",
            password: ""
        },
        validationSchema: Yup.object({
            email: Yup.string().email("Invalid Email Address").required("Email is required"),
            password: Yup.string().required("Password is required")
        }),
        onSubmit: (values) => {
            if (values.email === 'app@gmail.com' && values.password === 'app@123') {
                localStorage.setItem("isLoggedIn", true);
                nav("/home")
                window.location.reload()
            }
            else {
                alert('Invalid Email or Password')
            }
            console.log(values)
        }
    })


    // const [data, setData] = useState({
    //     email: "",
    //     password: ""
    // })

    // const handleChange = (e) => {
    //     setData({ [e.target.name]: e.target.value })
    // }

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     console.log(e)
    //     console.log(data)
    //     console.table(data)
    // }

    // const handleLogin = () => {
    //     nav("/")
    // }

    return (
        <div className='container d-flex justify-content-center align-items-center' style={{ height: "100vh" }}>
            <form onSubmit={formik.handleSubmit} className='my-5 d-flex mx-auto flex-column shadow p-5 wrapper' style={{ padding: "20px" }}>
                <div className='icon-parent'> 
                <h1 className='account-icon'> <span class="material-icons-outlined">
                    person
                </span></h1>
                </div>
               
                <h1 className='text-center mb-3 fs-2'>Login<span className="material-icons-outlined icon">
                    login
                </span></h1>
                <div>
                    <label className="form-label mb-1">Email:</label>
                    <input type="email" className="form-control mb-1" name='email'
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder='your-email@gmail.com' />
                    {formik.touched.email && formik.errors.email ? (<div className='text-danger mb-3'>{formik.errors.email}</div>) : null}
                </div>
                <div>
                    <label className="form-label mb-1">Password:</label>
                    <input type="password" className="form-control mb-1" name='password'
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder='your Password' />
                    {formik.touched.password && formik.errors.password ? (<div className='text-danger'>{formik.errors.password}</div>) : ""}
                </div>
                <button type='submit' className='btn d-flex mx-auto mt-3 btn-color text-white'>Login</button>
            </form>
        </div>

        // <div className='container'>
        //     <form onSubmit={handleSubmit} className='my-5 w-50 d-flex mx-auto flex-column shadow p-5'>
        //         <h1 className='text-center'>Login<span className="material-icons-outlined">
        //             login
        //         </span></h1>
        //         <div>
        //             <label className="form-label mb-1">Email:</label>
        //             <input type="email" className="form-control mb-3" name='email' value={data.email} onChange={handleChange} />
        //         </div>
        //         <div>
        //             <label className="form-label mb-1">Password:</label>
        //             <input type="password" className="form-control mb-3" name='password' value={data.password} onChange={handleChange} />
        //         </div>
        //         <button type='submit' className='btn btn-secondary d-flex mx-auto' onClick={handleLogin}>Login</button>
        //     </form>
        // </div>
    )
}

export default LoginPage