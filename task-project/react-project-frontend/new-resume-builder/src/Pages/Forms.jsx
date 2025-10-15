import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Forms = () => {

  const navigate = useNavigate();

  const params = useParams()
  const { id } = params;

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
        navigate("/");
      } catch (error) {
        console.error(error);
      }
    } else {
      try {
        const res = await axios.post("http://localhost:8089/user", formData);
        console.log(res.data);
        setFormData(formData);
        navigate("/");
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col">
        <form onSubmit={handleSubmit}>
      <label>Image:</label>
      <input
        type="text"
        name="image"
        value={formData.image}
        onChange={handleChange}
        placeholder="Image URL"
      />

      <label>Username:</label>
      <input
        type="text"
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="Username"
        required
      />

      <label>Role:</label>
      <input
        type="text"
        name="role"
        value={formData.role}
        onChange={handleChange}
        placeholder="Role"
      />

      <label>Education:</label>
      {formData.education.map((educationObj, index) => (
        <div key={index}>
          <input
            type="text"
            name={`education.${index}.qualification`}
            value={educationObj.qualification}
            onChange={handleChange}
            placeholder="Qualification"
          />
          <input
            type="text"
            name={`education.${index}.year`}
            value={educationObj.year}
            onChange={handleChange}
            placeholder="Year"
          />
          <input
            type="text"
            name={`education.${index}.gpa`}
            value={educationObj.gpa}
            onChange={handleChange}
            placeholder="GPA"
          />
          <input
            type="text"
            name={`education.${index}.university`}
            value={educationObj.university}
            onChange={handleChange}
            placeholder="University"
          />
          <input
            type="text"
            name={`education.${index}.location`}
            value={educationObj.location}
            onChange={handleChange}
            placeholder="Location"
          />
        </div>
      ))}

      <label>Professional Description:</label>
      <input
        type="text"
        name="professionalDescription"
        value={formData.professionalDescription}
        onChange={handleChange}
        placeholder="Professional Description"
      />

      <label>Career Description:</label>
      <input
        type="text"
        name="careerDescription"
        value={formData.careerDescription}
        onChange={handleChange}
        placeholder="Career Description"
      />

      <label>Experiences:</label>
      <input
        type="text"
        name="experiences"
        value={formData.experiences}
        onChange={handleChange}
        placeholder="Experiences"
      />

      <label>Skills:</label>
      {formData.skills.map((skillObj, index) => (
        <div key={index}>
          <input
            type="text"
            name={`skills.${index}.skillname`}
            value={skillObj.skillname}
            onChange={handleChange}
            placeholder="Skill Name"
          />
          <input
            type="text"
            name={`skills.${index}.proficiency`}
            value={skillObj.proficiency}
            onChange={handleChange}
            placeholder="Proficiency"
          />
        </div>
      ))}

      <label>Achievements:</label>
      <input
        type="text"
        name="achievements"
        value={formData.achievements}
        onChange={handleChange}
        placeholder="Achievements"
      />

      <label>Email:</label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />

      <label>Number:</label>
      <input
        type="tel"
        name="number"
        value={formData.number}
        onChange={handleChange}
        placeholder="Number"
      />

      <label>Address:</label>
      <input
        type="text"
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="Address"
      />

      <button type="submit">Submit</button>
    </form>
        </div>
      </div>
 
    </div> 
  );
};

export default Forms;
