import React from 'react'
import PrimaryNav from './PrimaryNav'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
        <PrimaryNav/>
        <Outlet/>
    </div>
  )
}

export default Layout