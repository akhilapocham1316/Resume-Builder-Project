import React from 'react'
import Form from "react-bootstrap/Form";

const FormPerDet = ({ formik }) => {
    return (
        <>
            <Form.Group className="mb-1 mt-2" controlId="image">
                <Form.Label>Image:</Form.Label>
                <Form.Control
                    type="text"
                    name="image"
                    onChange={formik.handleChange}
                    value={formik.values.image}
                    placeholder="Enter Image"
                    onBlur={formik.handleBlur}
                />
                <Form.Text className="text-danger">
                    {formik.touched.image && formik.errors.image ? (
                        <div className="text-danger">{formik.errors.image}</div>
                    ) : null}
                </Form.Text>
            </Form.Group>
            <Form.Group className="mb-1" controlId="username">
                <Form.Label>Username:</Form.Label>
                <Form.Control
                    type="text"
                    name="username"
                    onChange={formik.handleChange}
                    value={formik.values.username}
                    placeholder="Enter Username"
                    onBlur={formik.handleBlur}
                />
                <Form.Text className="text-danger">
                    {formik.touched.username && formik.errors.username ? (
                        <div className="text-danger">{formik.errors.username}</div>
                    ) : null}
                </Form.Text>
            </Form.Group>
            <Form.Group className="mb-1" controlId="role">
                <Form.Label>Role:</Form.Label>
                <Form.Control
                    type="text"
                    name="role"
                    onChange={formik.handleChange}
                    value={formik.values.role}
                    placeholder="Enter Role"
                    onBlur={formik.handleBlur}
                />
                <Form.Text className="text-danger">
                    {formik.touched.role && formik.errors.role ? (
                        <div className="text-danger">{formik.errors.role}</div>
                    ) : null}
                </Form.Text>
            </Form.Group>
        </>
    )
}

export default FormPerDet