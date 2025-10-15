import React from 'react'
import Form from "react-bootstrap/Form";

const FormSkills = ({ formik }) => {
    return (
        <>
            <Form.Group className="mb-1 mt-2" controlId="experiences">
                <Form.Label>Experience:</Form.Label>

                <Form.Control
                    as="select"
                    name="experiences"
                    onChange={formik.handleChange}
                    value={formik.values.experiences}
                    placeholder="Select Experience"
                    onBlur={formik.handleBlur}
                    className="w-50"
                >
                    <option value="" className="w-25">Select Any One</option>
                    <option value="No Experience">No Experience</option>
                    <option value="internship">Internship</option>
                    <option value="experienced">Experienced</option>
                    <option value="3 years">1 year</option>
                    <option value="4 years">2 years</option>
                    <option value="3+ years">3+ years</option>
                </Form.Control>
                <Form.Text className="text-danger">
                    {formik.touched.experiences && formik.errors.experiences ? (
                        <div className="text-danger">{formik.errors.experiences}</div>
                    ) : null}
                </Form.Text>
            </Form.Group>

            <div className="d-flex justify-content-space-between gap-2">
                <Form.Group className="mb-1" controlId="skillname">
                    <Form.Label>Skillname:</Form.Label>
                    <Form.Control
                        type="text"
                        name="skillname"
                        onChange={formik.handleChange}
                        value={formik.values.skillname}
                        placeholder="Enter Skillname"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.skillname && formik.errors.skillname ? (
                            <div className="text-danger">{formik.errors.skillname}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
                <Form.Group className="mb-1" controlId="proficiency">
                    <Form.Label>Proficiency:</Form.Label>
                    <Form.Control
                        type="number"
                        name="proficiency"
                        onChange={formik.handleChange}
                        value={formik.values.proficiency}
                        placeholder="Enter Proficiency"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.proficiency && formik.errors.proficiency ? (
                            <div className="text-danger">{formik.errors.proficiency}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
            </div>

            <div className="d-flex justify-content-space-between gap-2">
                <Form.Group className="mb-1" controlId="skillname1">
                    <Form.Label>Skillname-1:</Form.Label>
                    <Form.Control
                        type="text"
                        name="skillname1"
                        onChange={formik.handleChange}
                        value={formik.values.skillname1}
                        placeholder="Enter Skillname1"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.skillname1 && formik.errors.skillname1 ? (
                            <div className="text-danger">{formik.errors.skillname1}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
                <Form.Group className="mb-1" controlId="proficiency1">
                    <Form.Label>Proficiency-1:</Form.Label>
                    <Form.Control
                        type="number"
                        name="proficiency1"
                        onChange={formik.handleChange}
                        value={formik.values.proficiency1}
                        placeholder="Enter Proficiency1"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.proficiency1 && formik.errors.proficiency1 ? (
                            <div className="text-danger">{formik.errors.proficiency1}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
            </div>
        </>
    )
}

export default FormSkills