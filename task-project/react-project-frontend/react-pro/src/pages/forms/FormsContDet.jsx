import React from 'react'
import Form from "react-bootstrap/Form";

const FormsContDet = ({ formik }) => {
    return (
        <>
            <Form.Group className="mb-1 mt-2" controlId="email">
                <Form.Label>Email:</Form.Label>
                <Form.Control
                    type="email"
                    name="email"
                    onChange={formik.handleChange}
                    value={formik.values.email}
                    placeholder="Enter Email"
                    onBlur={formik.handleBlur}
                />
                <Form.Text className="text-danger">
                    {formik.touched.email && formik.errors.email ? (
                        <div className="text-danger">{formik.errors.email}</div>
                    ) : null}
                </Form.Text>
            </Form.Group>
            <Form.Group className="mb-1" controlId="number">
                <Form.Label>Number:</Form.Label>
                <Form.Control
                    type="number"
                    name="number"
                    onChange={formik.handleChange}
                    value={formik.values.number}
                    placeholder="Enter Number"
                    onBlur={formik.handleBlur}
                />
                <Form.Text className="text-danger">
                    {formik.touched.number && formik.errors.number ? (
                        <div className="text-danger">{formik.errors.number}</div>
                    ) : null}
                </Form.Text>
            </Form.Group>
            <Form.Group className="mb-1" controlId="address">
                <Form.Label>Address:</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={3}
                    type="text"
                    name="address"
                    onChange={formik.handleChange}
                    value={formik.values.address}
                    placeholder="Enter address"
                    onBlur={formik.handleBlur}
                />
                <Form.Text className="text-danger">
                    {formik.touched.address && formik.errors.address ? (
                        <div className="text-danger">{formik.errors.address}</div>
                    ) : null}
                </Form.Text>
            </Form.Group>
        </>
    )
}

export default FormsContDet