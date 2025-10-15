import React from "react"

const ProjectItem = props => {

    const { projectDetails } = props
    const { projectId, imageURL, description, title } = projectDetails

    return (
        <div className="project-parent">
            <img
                className="project-item-image img-fluid"
                src={imageURL}
                alt={`project-item${projectId}`}
            />
            <div className="text-center">
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
        </div>
    )
}

export default ProjectItem