import React, { useState } from 'react'

const UserDetails = (props) => {

    const { userList, onDelete } = props;
    const { id, name, imageUrl, role } = userList;

    const handleDelete = () => {
        onDelete(id)
    }

    return (
        <>
            <div className='p-wrapper mx-auto'>
                <img src={imageUrl} alt="user-IMAGES" className='p-img' />

                <div>
                    <h6>{name}</h6>
                    <h6>{role}</h6>
                </div>

                <h6><span className="material-icons-outlined text-danger" onClick={handleDelete}>
                    delete_outline
                </span></h6>
            </div>
        </>
    )
}

export default UserDetails