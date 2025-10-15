import React, { useState } from 'react'
import UserDetails from './UserDetails'

const Search = () => {

    const [userList, setUserList] = useState([
        {
            id: 1,
            imageUrl: 'https://assets.ccbp.in/frontend/react-js/esther-howard-img.png',
            name: 'Esther Howard',
            role: 'Software Developer'
        },
        {
            id: 2,
            imageUrl: 'https://assets.ccbp.in/frontend/react-js/floyd-miles-img.png',
            name: 'Floyd Miles',
            role: 'Software Developer'
        },
        {
            id: 3,
            imageUrl: 'https://assets.ccbp.in/frontend/react-js/jacob-jones-img.png',
            name: 'Jacob Jones',
            role: 'Software Developer'
        },
        {
            id: 4,
            imageUrl: 'https://assets.ccbp.in/frontend/react-js/devon-lane-img.png',
            name: 'Devon Lane',
            role: 'Software Developer'
        }
    ])

    const [searchInput, setSearchInput] = useState("")

    const filterUserData = userList.filter((eachUser) =>
        eachUser.name.toLowerCase().includes(searchInput.toLowerCase())
    );

    const handleDelete = (id) => {
        setUserList((prevUserList) => prevUserList.filter((user) => user.id !== id))
    }

    return (
        <div>
            <h1 className="text-center mt-3">Users List</h1>

            <input type="search" className='s-wrap mx-auto'
                placeholder='Search UserName'
                onChange={(e) => setSearchInput(e.target.value)}
                value={searchInput} />

            {filterUserData.map((eachUser) => (

                <UserDetails userList={eachUser} key={eachUser.id} onDelete={handleDelete} />
            )

                // <div key={eachUser.id} className='p-wrapper mx-auto'>
                //     <img src={eachUser.imageUrl} alt="user-IMAGES" className='p-img' />

                //     <div>
                //         <h6>{eachUser.name}</h6>
                //         <h6>{eachUser.role}</h6>
                //     </div>

                //     <h6><span className="material-icons-outlined text-danger">
                //         delete_outline
                //     </span></h6>
                // </div>

            )}
        </div>
    )
}

export default Search