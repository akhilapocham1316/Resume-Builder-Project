import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Stepper, Step } from "react-form-stepper";
import { Button, Col, Container, Row } from "react-bootstrap";

const ResumeForm = () => {

    const navigate = useNavigate();
    const [goSteps, setGoSteps] = useState(0);

    const [formErrors, setFormErrors] = useState({});

    const params = useParams()
    const { id } = params;

    const validateForm = () => {
        const errors = {};

        // Perform validations for each step
        if (goSteps === 0) {
            if (!formData.image) {
                errors.image = "Image is required";
            }
            if (!formData.role) {
                errors.role = "Role is required";
            }
            if (!formData.username) {
                errors.username = "Username is required.";
            }
        } else if (goSteps === 1) {
            console.log("erfer")
            if (!formData.professionalDescription) {
                console.log(!formData.professionalDescription)
                errors.professionalDescription = "Professional description is required.";
            }
            if (!formData.careerDescription) {
                errors.careerDescription = "Career description is required";
            }
            if (!formData.achievements) {
                errors.achievements = "Achievements are required";
            }
            if (!formData.experiences) {
                errors.experiences = "Experiences are required";
            }

        } else if (goSteps === 2) {
            if (formData.education.length === 0) {
                errors.education = "At least one education entry is required.";
            } else {
                formData.education.forEach((education, index) => {
                    if (!education.qualification) {
                        errors[`education.${index}.qualification`] = "Qualification is required.";
                    }
                    if (!education.year) {
                        errors[`education.${index}.year`] = "Year is required.";
                    }
                    if (!education.gpa) {
                        errors[`education.${index}.gpa`] = "GPA is required.";
                    }
                    if (!education.location) {
                        errors[`education.${index}.location`] = "Location is required.";
                    }
                    if (!education.university) {
                        errors[`education.${index}.university`] = "University is required.";
                    }
                });
            }
        }
        else if (goSteps === 3) {
            if (!formData.email) {
                errors.email = "Email is required.";
            }
            if (!formData.number) {
                errors.number = "Number is required";
            }
            if (!formData.address) {
                errors.address = "Address is required";
            }
        } else if (goSteps === 4) {
            if (formData.skills.length === 0) {
                errors.skills = "At least one skill entry is required.";
            } else {
                formData.skills.forEach((skill, index) => {
                    if (!skill.skillname) {
                        errors[`skills.${index}.skillname`] = "Skill name is required.";
                    }
                    if (!skill.proficiency) {
                        errors[`skills.${index}.proficiency`] = "Proficiency is required.";
                    }
                });
            }
        }

        setFormErrors(errors);
        // console.log(errors)
        // console.log(Object.keys(errors))
        // console.log(Object.keys(errors).length === 0)
        return Object.keys(errors).length === 0; // Returns true if there are no errors
    };


    const handleBlur = () => {
        validateForm()
    }

    const handleNext = () => {
        // setGoSteps(goSteps + 1)
        const isValid = validateForm();
        console.log(isValid)
        if (isValid) {
            setFormErrors({});
            setGoSteps(goSteps + 1);
        }
    };
    const handlePrevious = () => {
        setGoSteps(goSteps - 1);
    };

    const [formData, setFormData] = useState({
        // Initial form data
        image: "",
        username: "",
        role: "",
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
        professionalDescription: "",
        careerDescription: "",
        experiences: "",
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
        achievements: "",
        email: "",
        number: "",
        address: "",
    });

    // Handle form field changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        // Check if the field belongs to a nested array (skills or education)
        const nestedFieldName = name.split(".");

        if (nestedFieldName.length === 3) {
            const [fieldName, index, subFieldName] = nestedFieldName;
            const updatedNestedArray = [...formData[fieldName]];
            updatedNestedArray[index][subFieldName] = value;

            setFormData((prevFormData) => ({
                ...prevFormData,
                [fieldName]: updatedNestedArray,
            }));
        } else {
            setFormData((prevFormData) => ({
                ...prevFormData,
                [name]: value,
            }));
        }
    };

    useEffect(() => {
        if (id) {
            fetchUserData();
        }
    }, [id]);

    const fetchUserData = async () => {
        try {
            const res = await axios.get(`http://localhost:8089/user/${id}`);
            const userData = res.data;
            setFormData(userData);
        } catch (error) {
            console.error(error);
        }
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (id) {
            try {
                const res = await axios.patch(`http://localhost:8089/user/${id}`, formData);
                console.log(res.data);
                setFormData(formData);
                navigate("home");
            } catch (error) {
                console.error(error);
            }
        } else {
            try {
                const res = await axios.post("http://localhost:8089/user", formData);
                console.log(res.data);
                setFormData(formData);
                navigate("home");
            } catch (error) {
                console.error(error);
            }
        }
    };

    return (
        <>
            <div className="stepper-form mx-5">
                <Stepper activeStep={goSteps} className="mt-3 table-responsive">
                    <Step onClick={() => setGoSteps(0)} label="Personal Details" />
                    <Step onClick={() => setGoSteps(1)} label="Professional Details" />
                    <Step onClick={() => setGoSteps(2)} label="Educational Details" />
                    <Step onClick={() => setGoSteps(3)} label="Contact Details" />
                    <Step onClick={() => setGoSteps(4)} label="Skill Details" />
                </Stepper>
            </div>
            <Container className="w-50 shadow mb-5 mt-2 px-4">
                <Row>
                    <Col>
                        {goSteps === 0 && (
                            <div className='container'>
                                <h2 className="text-center text-secondary mt-4">Personal Details</h2>
                                <form onSubmit={handleSubmit}>
                                    <label className="form-label mb-1">Image:</label>
                                    <input
                                        type="text"
                                        className="form-control mb-1"
                                        name="image"
                                        value={formData.image}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="Image URL"
                                    // required
                                    />
                                    {formErrors.image && <p className="text-danger">{formErrors.image}</p>}
                                    <label className="form-label mb-1">Username:</label>
                                    <input
                                        type="text"
                                        className="form-control mb-1"
                                        name="username"
                                        value={formData.username}
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        placeholder="Username"
                                    />
                                    {formErrors.username && <p className="text-danger">{formErrors.username}</p>}
                                    <label className="form-label mb-1">Role:</label>
                                    <input
                                        type="text"
                                        className="form-control mb-1"
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        placeholder="Role"
                                        onBlur={handleBlur}
                                    />
                                    {formErrors.role && <p className="text-danger">{formErrors.role}</p>}
                                    <Button variant="info" onClick={handleNext} className="mt-3 mb-5 d-flex mx-auto">
                                        Next
                                    </Button>
                                </form>
                            </div>
                        )}
                        {goSteps === 1 && (
                            <div className='container'>
                                <h2 className="text-center text-secondary mt-4">Professional Details</h2>
                                <form onSubmit={handleSubmit}>
                                    <label className="form-label mb-1">Professional Details:</label>
                                    <input
                                        className="form-control mb-1"
                                        type="text"
                                        name="professionalDescription"
                                        value={formData.professionalDescription}
                                        onChange={handleChange}
                                        placeholder="Professional Description"
                                        onBlur={handleBlur}
                                    />
                                    {formErrors.professionalDescription && <p className="text-danger">{formErrors.professionalDescription}</p>}
                                    <label className="form-label mb-1">Career Description:</label>
                                    <input
                                        className="form-control mb-1"
                                        type="text"
                                        name="careerDescription"
                                        value={formData.careerDescription}
                                        onChange={handleChange}
                                        placeholder="Career Description"
                                        onBlur={handleBlur}
                                    />
                                    {formErrors.careerDescription && <p className="text-danger">{formErrors.careerDescription}</p>}
                                    <label className="form-label mb-1">Achievements:</label>
                                    <input
                                        type="text"
                                        className="form-control mb-1"
                                        name="achievements"
                                        value={formData.achievements}
                                        onChange={handleChange}
                                        placeholder="Achievements"
                                        onBlur={handleBlur}
                                    />
                                    {formErrors.achievements && <p className="text-danger">{formErrors.achievements}</p>}
                                    <label className="form-label mb-1">Experiences:</label>
                                    <select
                                        className="form-control mb-1"
                                        name="experiences"
                                        value={formData.experiences}
                                        onChange={handleChange}
                                        placeholder="Experiences"
                                        onBlur={handleBlur}
                                    >
                                        <option value="">Select Any One</option>
                                        <option value="No Experience">No Experience</option>
                                        <option value="internship">Internship</option>
                                        <option value="experienced">Experienced</option>
                                        <option value="1 year">1 year</option>
                                        <option value="2 years">2 years</option>
                                        <option value="3+ years">3+ years</option>
                                    </select>
                                    {formErrors.experiences && <p className="text-danger">{formErrors.experiences}</p>}

                                    <div className="d-flex justify-content-center gap-3">

                                        <Button variant="secondary" type="button" onClick={handlePrevious} className="mt-3 mb-5">Previous</Button>
                                        <Button variant="info" onClick={handleNext} className="mt-3 mb-5 d-flex mx-auto">
                                            Next
                                        </Button>
                                        {/* {formErrors === true ? (
                                            <Button
                                                variant="info"
                                                type="submit"
                                                onClick={handleNext}    
                                                className="mt-3 mb-5"
                                            >
                                                Next
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="info"
                                                type="submit"
                                                onClick={handleNext}
                                                className="mt-3 mb-5"
                                                disabled
                                            >
                                                Next
                                            </Button>
                                        )} */}
                                    </div>
                                </form>
                            </div>
                        )}
                        {goSteps === 2 && (
                            <div className='container'>
                                <h2 className="text-center text-secondary mt-4">Education Details</h2>
                                <form onSubmit={handleSubmit}>
                                    {formData.education.map((educationObj, index) => (

                                        <div key={index} className="d-flex gap-5">
                                            <div>
                                                <label className="form-label mb-1">Qualification:</label>
                                                <input
                                                    type="text"
                                                    className="form-control mb-1"
                                                    name={`education.${index}.qualification`}
                                                    value={educationObj.qualification}
                                                    onChange={handleChange}
                                                    placeholder="Qualification"
                                                    onBlur={handleBlur}
                                                />
                                                {formErrors.qualification && <p className="text-danger">{formErrors.qualification}</p>}
                                                <label className="form-label mb-1">Year:</label>
                                                <input
                                                    type="text"
                                                    className="form-control mb-1"
                                                    name={`education.${index}.year`}
                                                    value={educationObj.year}
                                                    onChange={handleChange}
                                                    placeholder="Year"
                                                    onBlur={handleBlur}
                                                />
                                                {formErrors.year && <p className="text-danger">{formErrors.year}</p>}
                                                <label className="form-label mb-1">GPA:</label>
                                                <input
                                                    type="text"
                                                    className="form-control mb-1"
                                                    name={`education.${index}.gpa`}
                                                    value={educationObj.gpa}
                                                    onChange={handleChange}
                                                    placeholder="GPA"
                                                    onBlur={handleBlur}
                                                />
                                                {formErrors.gpa && <p className="text-danger">{formErrors.gpa}</p>}
                                            </div>
                                            <div>

                                                <label className="form-label mb-1">University:</label>
                                                <input
                                                    type="text"
                                                    className="form-control mb-1"
                                                    name={`education.${index}.university`}
                                                    value={educationObj.university}
                                                    onChange={handleChange}
                                                    placeholder="University"
                                                    onBlur={handleBlur}
                                                />
                                                {formErrors.university && <p className="text-danger">{formErrors.university}</p>}
                                                <label className="form-label mb-1">Location:</label>
                                                <input
                                                    type="text"
                                                    className="form-control mb-1"
                                                    name={`education.${index}.location`}
                                                    value={educationObj.location}
                                                    onChange={handleChange}
                                                    placeholder="Location"
                                                    onBlur={handleBlur}
                                                />
                                                {formErrors.location && <p className="text-danger">{formErrors.location}</p>}
                                            </div>
                                        </div>
                                    ))}
                                    <div className="d-flex justify-content-center gap-3">
                                        <Button variant="secondary" type="button" onClick={handlePrevious} className="mt-3 mb-5">Previous</Button>
                                        <Button variant="info" onClick={handleNext} className="mt-3 mb-5">Next</Button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {goSteps === 3 && (
                            <div className='container'>
                                <h2 className="text-center text-secondary mt-4">Contact Details</h2>
                                <form onSubmit={handleSubmit}>
                                    <label className="form-label mb-1">Email:</label>
                                    <input
                                        type="email"
                                        className="form-control mb-1"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Email"
                                        onBlur={handleBlur}
                                    />
                                    {formErrors.email && <p className="text-danger">{formErrors.email}</p>}
                                    <label className="form-label mb-1">Number:</label>
                                    <input
                                        type="tel"
                                        className="form-control mb-1"
                                        name="number"
                                        value={formData.number}
                                        onChange={handleChange}
                                        placeholder="Number"
                                        onBlur={handleBlur}
                                    />
                                    {formErrors.number && <p className="text-danger">{formErrors.number}</p>}
                                    <label className="form-label mb-1">Address:</label>
                                    <input
                                        type="text"
                                        className="form-control mb-1"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="Address"
                                        onBlur={handleBlur}
                                    />
                                    {formErrors.address && <p className="text-danger">{formErrors.address}</p>}
                                    <div className="d-flex justify-content-center gap-3">
                                        {/* {validateForm() === false ? <Button variant="info" type="submit" onClick={handleNext} className="mt-3 mb-5 d-none">Next</Button> : <Button variant="info" type="submit" onClick={handleNext} className="mt-3 mb-5 d-block">Next</Button>} */}
                                        <Button variant="secondary" type="button" onClick={handlePrevious} className="mt-3 mb-5">Previous</Button>
                                        <Button variant="info" onClick={handleNext} className="mt-3 mb-5">Next</Button>
                                    </div>
                                </form>
                            </div>
                        )}
                        {goSteps === 4 && (
                            <div className='container'>
                                <h2 className="text-center text-secondary mt-4">Skill Details</h2>
                                <form onSubmit={handleSubmit}>
                                    {formData.skills.map((skillObj, index) => (
                                        <div key={index} className="d-flex gap-5">
                                            <div>
                                                <label className="form-label mb-1">Skill Name:</label>
                                                <input
                                                    type="text"
                                                    className="form-control mb-1"
                                                    name={`skills.${index}.skillname`}
                                                    value={skillObj.skillname}
                                                    onChange={handleChange}
                                                    placeholder="Skill Name"
                                                    onBlur={handleBlur}
                                                />
                                                {formErrors.skillname && <p className="text-danger">{formErrors.skillname}</p>}</div>
                                            <div>
                                                <label className="form-label mb-1">Proficiency:</label>
                                                <input
                                                    type="number"
                                                    className="form-control mb-1"
                                                    name={`skills.${index}.proficiency`}
                                                    value={skillObj.proficiency}
                                                    onChange={handleChange}
                                                    placeholder="Proficiency"
                                                    onBlur={handleBlur}
                                                />
                                                {formErrors.proficiency && <p className="text-danger">{formErrors.proficiency}</p>}
                                            </div>
                                        </div>
                                    ))}
                                    <div className="d-flex justify-content-center gap-3">
                                        <Button variant="secondary" type="button" onClick={handlePrevious} className="mt-3 mb-5">Previous</Button>
                                        <button type="submit" className="mt-3 mb-5 btn btn-outline-secondary">Submit</button>
                                    </div>

                                </form>
                            </div>
                        )}
                    </Col>
                </Row>
            </Container>
        </>
    );
};

export default ResumeForm;


