import React from 'react'
import { useForm } from 'react-hook-form'


const ReactHookForm = () => {

    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        console.log(data)
    }

    return (
        <>
        <div className='container w-50 my-5'>
            <form onSubmit={handleSubmit(onSubmit)}>
                <label className="form-label mb-1">FirstName:</label>
                <input className="form-control mb-1" type="text" {...register("firstName", { required: true, maxLength: 20, minLength: 5 })} />
                {errors.firstName?.type === 'required' && <p role="alert" className='text-danger'>First name is required</p>}

                <label className="form-label mb-1">LastName:</label>
                <input className="form-control mb-1" type='text' {...register("lastName", { required: true, pattern: /^[A-Za-z]+$/i })} />
                {errors.lastName?.type === 'required' && <p role="alert" className='text-danger'>Last name is required</p>}

                <label className="form-label mb-1">Phone Number:</label>
                <input className="form-control mb-1" type='number' {...register("number", { required: true, minLength: 10, maxLength: 10 })} />
                {errors.number?.type === 'required' && <p role='alert' className='text-danger'>Enter 10 digits only</p>}

                <label className="form-label mb-1">Age:</label>
                <input className="form-control mb-1" type="number" {...register("age", { required: true, min: 18, max: 99 })} />
                {errors.age?.type === 'required' && <p role="alert" className='text-danger'>Age is required</p>}

                <button type="submit" className="mt-3 mb-5 btn btn-outline-secondary d-flex mx-auto">Submit</button>
            </form>
        </div>

{/* 
        <div className='grid-p'>
            <div>bmnbk</div>
            <div>bnkfgnbk</div>
            <div>mmbkgnb</div>
            <div>nmgnbjk</div>
        </div> */}
        </>
    )
}

export default ReactHookForm