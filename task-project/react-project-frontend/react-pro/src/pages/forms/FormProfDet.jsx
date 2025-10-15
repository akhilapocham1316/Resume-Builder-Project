import React from 'react'
import Form from "react-bootstrap/Form";

const FormProfDet = ({ formik }) => {
    return (
        <>
            <Form.Group className="mb-1 mt-2" controlId="professionalDescription">
                <Form.Label>ProfessionalDescription:</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={3}
                    type="text"
                    name="professionalDescription"
                    onChange={formik.handleChange}
                    value={formik.values.professionalDescription}
                    placeholder="Enter ProfessionalDescription"
                    onBlur={formik.handleBlur}
                />
                <Form.Text className="text-danger">
                    {formik.touched.professionalDescription && formik.errors.professionalDescription ? (
                        <div className="text-danger">{formik.errors.professionalDescription}</div>
                    ) : null}
                </Form.Text>
            </Form.Group>
            <Form.Group className="mb-1" controlId="careerDescription">
                <Form.Label>CareerDescription:</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={3}
                    type="text"
                    name="careerDescription"
                    onChange={formik.handleChange}
                    value={formik.values.careerDescription}
                    placeholder="Enter CareerDescription"
                    onBlur={formik.handleBlur}
                />
                <Form.Text className="text-danger">
                    {formik.touched.careerDescription && formik.errors.careerDescription ? (
                        <div className="text-danger">{formik.errors.careerDescription}</div>
                    ) : null}
                </Form.Text>
            </Form.Group>
            <Form.Group className="mb-1" controlId="achievements">
                <Form.Label>Achievements:</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={3}
                    type="text"
                    name="achievements"
                    onChange={formik.handleChange}
                    value={formik.values.achievements}
                    placeholder="Enter Achievements"
                    onBlur={formik.handleBlur}
                />
                <Form.Text className="text-danger">
                    {formik.touched.achievements && formik.errors.achievements ? (
                        <div className="text-danger">{formik.errors.achievements}</div>
                    ) : null}
                </Form.Text>
            </Form.Group>
        </>
    )
}

export default FormProfDet