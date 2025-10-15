import React, { useState, useEffect } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import FormEduDet from "./forms/FormEduDet";
import FormPerDet from "./forms/FormPerDet";
import FormsContDet from "./forms/FormsContDet";
import FormProfDet from "./forms/FormProfDet";
import FormSkills from "./forms/FormSkills";
import { Stepper, Step } from "react-form-stepper";
import { Col, Container, Row } from "react-bootstrap";

const Forms = () => {
    const navigate = useNavigate();
    const [goSteps, setGoSteps] = useState(0);

    const params = useParams();
    const { id } = params;

    const defaultValues = {
        image: '',
        username: '',
        role: '',
        education: [
            {
              qualification: "",
              year: "",
              gpa: "",
              university: "",
              location: "",
            },
            {
              qualification: "",
              year: "",
              gpa: "",
              university: "",
              location: "",
            },
          ],
        professionalDescription: '',
        careerDescription: '',
        experiences: '',
        skills: [
            {
              skillname: "",
              proficiency: "",
            },
            {
              skillname: "",
              proficiency: "",
            },
          ],
        achievements: '',
        email: '',
        number: '',
        address: '',
    };

    const [product, setProduct] = useState(defaultValues);

    useEffect(() => {
        if (!id) {
            // id is not available
            return;
        }
        axios.get('http://localhost:8081/resume/' + id).then((res) => {
            const temp = { ...defaultValues, ...res.data };
            setProduct(temp);
        });
    }, []);

    const validationSchema = Yup.object().shape({
        image: Yup.string().required('Image is required'),
        username: Yup.string()
            .min(3, 'Must be 4 characters or more')
            .max(150, 'Must be 30 characters or less')
            .required('Username is required'),
        role: Yup.string()
            .min(3, 'Must be 8 characters or more')
            .max(150, 'Must be 100 characters or less')
            .required('Role is required'),
        qualification: Yup.string().required('Qualification is required'),
        year: Yup.string().required('Year is required'),
        gpa: Yup.string().required('GPA is required'),
        university: Yup.string().required('University is required'),
        location: Yup.string().required('Location is required'),
        experiences: Yup.string().required('Experiences is required'),
        skillname: Yup.string().required('Skill name is required'),
        proficiency: Yup.number().required('Proficiency is required'),
        professionalDescription: Yup.string().required('Professional description is required'),
        careerDescription: Yup.string().required('Career description is required'),
        achievements: Yup.string().required('Achievements is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
        number: Yup.number().required('Phone number is required'),
        address: Yup.string().required('Address is required'),
    });

    const formik = useFormik({
        initialValues: product,
        enableReinitialize: true,
        validationSchema: validationSchema,
        onSubmit: (values) => {
            console.log(JSON.stringify(values, null, 2));
            if (id) {
                // id is available, update request
                axios
                    .patch('http://localhost:8081/resume/' + id, values)
                    .then(function (response) {
                        console.log(response);
                        navigate('/');
                    })
                    .catch(function (error) {
                        console.log(error);
                    });
            } else {
                //id is not available create request
                axios
                    .post("http://localhost:8081/resume", values)
                    .then(function (response) {
                        console.log(response);
                        navigate("/");
                    })
                    .catch(function (error) {
                        console.log(error);
                    });
            }
        },
    })

    const handleNext = () => {
        setGoSteps(goSteps + 1);
    };

    const handlePrevious = () => {
        setGoSteps(goSteps - 1);
    };

    return (
        <>
            <Stepper activeStep={goSteps} className="mt-3 w-50 d-flex mx-auto">
                <Step onClick={() => setGoSteps(0)} label="Personal Details" />
                <Step onClick={() => setGoSteps(1)} label="Educational Details" />
                <Step onClick={() => setGoSteps(2)} label="Professional Details" />
                <Step onClick={() => setGoSteps(3)} label="Contact Details" />
                <Step onClick={() => setGoSteps(4)} label="Skill Details" />
            </Stepper>
            <Container className="w-50 shadow mb-5 mt-2 px-4">
                <Row>
                    <Col>
                        {goSteps === 0 && (
                            <div className='container'>
                                <Form onSubmit={formik.handleSubmit} className="mt-2">
                                    <h1 className="text-center mt-3 mb-3 text-info heading-content">Personal Details</h1>
                                    <FormPerDet formik={formik} />
                                    {/* pass any other required props to the FormPerDet component */}
                                    <Button variant="primary" type="submit" onClick={handleNext} className="mt-3 mb-5 d-flex mx-auto">
                                        Next
                                    </Button>
                                </Form>
                            </div>)}

                        {goSteps === 1 && (
                            <div className='container' >
                                <Form onSubmit={formik.handleSubmit} className="mt-2">
                                    <h1 className="text-center mt-3 mb-3 text-info heading-content">Educational Details</h1>
                                    <FormEduDet formik={formik} />
                                    <div className="d-flex justify-content-center gap-3">
                                        <Button variant="secondary" type="button" onClick={handlePrevious} className="mt-3 mb-5">Previous</Button>
                                        <Button variant="info" type="submit" onClick={handleNext} className="mt-3 mb-5">Next</Button>
                                    </div>
                                </Form>
                            </div>)}

                        {goSteps === 2 && (
                            <div className='container'>
                                <Form onSubmit={formik.handleSubmit} className="mt-2">
                                    <h1 className="text-center mt-3 mb-3 text-info heading-content">Professional Details</h1>
                                    <FormProfDet formik={formik} />
                                    <div className="d-flex justify-content-center gap-3">
                                        <Button variant="secondary" type="button" onClick={handlePrevious} className="mt-3 mb-5">Previous</Button>
                                        <Button variant="info" type="submit" onClick={handleNext} className="mt-3 mb-5">Next</Button>
                                    </div>
                                </Form>
                            </div>)}

                        {goSteps === 3 && (
                            <div className='container'>
                                <Form onSubmit={formik.handleSubmit} className="mt-2">
                                    <h1 className="text-center mt-3 mb-3 text-info heading-content">Contact Details</h1>
                                    <FormsContDet formik={formik} />
                                    <div className="d-flex justify-content-center gap-3">
                                        <Button variant="secondary" type="button" onClick={handlePrevious} className="mt-3 mb-5">Previous</Button>
                                        <Button variant="info" type="submit" onClick={handleNext} className="mt-3 mb-5">Next</Button>
                                    </div>
                                </Form>
                            </div>)}

                        {goSteps === 4 && (
                            <div className='container'>
                                <Form onSubmit={formik.handleSubmit} className="mt-2">
                                    <h1 className="text-center mt-3 mb-3 text-info heading-content">Skill Details</h1>
                                    <FormSkills formik={formik} />
                                    <div className="d-flex justify-content-center gap-3">
                                        <Button variant="secondary" type="button" onClick={handlePrevious} className="mt-3 mb-5">Previous</Button>
                                        <Button variant="info" type="submit" className="mt-3 mb-5">Submit</Button>
                                    </div>
                                </Form>
                            </div>)}
                    </Col>
                </Row>
            </Container>
        </>

    );
};

export default Forms;
