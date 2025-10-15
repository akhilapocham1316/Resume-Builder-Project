// import React, { useState } from 'react'
// import { NavLink, useNavigate } from 'react-router-dom'
// import { useSelector } from 'react-redux';
// import { Badge } from 'react-bootstrap';

// const PrimaryNav = () => {

//     const nav = useNavigate()

//     const listCount = useSelector((state) => state.list.count)

//     const [expanded, setExpanded] = useState(false);

//     const toggleNav = () => {
//         setExpanded(!expanded);
//     };

//     const handleLogout = () => {
//         localStorage.removeItem("isLoggedIn")
//         window.location.reload()
//         nav("/")
//     }

//     // console.log(length)

//     return (
//         <div className="hide-on-print">
//             <nav className="navbar navbar-expand-lg navbar-light bg-secondary">
//                 <div className='container'>
//                     <h1>Resume Builder</h1>
//                     <button className="navbar-toggler" type="button" onClick={toggleNav}>
//                         <span className="navbar-toggler-icon"></span>
//                     </button>
//                     <div className={`collapse navbar-collapse ${expanded ? 'show' : ''}`}>
//                         <ul className="navbar-nav ms-auto rounded">
//                             <li className="nav-item">
//                                 <NavLink className="nav-link text-white position-relative mx-3" to="home" >Home
//                                     <Badge bg="danger" className="position-absolute top-0 bottom-5 ">{listCount}</Badge>
//                                 </NavLink>
//                             </li>
//                             <li className="nav-item">
//                                 <NavLink className="nav-link text-white" to="form">Form</NavLink>
//                             </li>
//                             <li className="nav-item">
//                                 <NavLink className="nav-link text-white" to="reacthookform">ReactHookForm</NavLink>
//                             </li>
//                             <li className="nav-item">
//                                 <NavLink className="nav-link text-white" to="search">Search</NavLink>
//                             </li>
//                             <li className="nav-item">
//                                 <button type='button' className='btn btn-danger' onClick={handleLogout}>Logout</button>
//                             </li>
//                         </ul>
//                     </div>
//                 </div>
//             </nav>
//         </div>
//     )
// }

// export default PrimaryNav

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AppBar, Toolbar, Typography, IconButton, Badge, Drawer, List, ListItem, ListItemText, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { styled } from '@mui/system';
import Hidden from '@mui/material/Hidden';

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    width: '50%',
  },
}));

const PrimaryNav = () => {
  const nav = useNavigate();
  const listCount = useSelector((state) => state.list.count);
  const [expanded, setExpanded] = useState(false);

  const toggleNav = () => {
    setExpanded(!expanded);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    window.location.reload();
    nav('/');
  };

  const closeNav = () => {
    setExpanded(false);
  };

  return (
    <div className="hide-on-print">
      <AppBar position="static" sx={{bgcolor:"#9ACEFF"}}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" component="div" sx={{color:"black"}}>
            Resume Builder
          </Typography>
          <Hidden mdUp>
            <IconButton color="inherit" onClick={toggleNav}>
              <MenuIcon />
            </IconButton>
          </Hidden>
          <Hidden smDown>
            <List sx={{ display: 'flex' }}>
              <ListItem button component={Link} to="/home" sx={{color:"black"}}>
                <ListItemText primary="Home" />
                <Box position="relative" top={-10}>
                  <Badge badgeContent={listCount} color="error" />
                </Box>
              </ListItem>
              <ListItem button component={Link} to="/form" sx={{color:"black"}}>
                <ListItemText primary="Form" />
              </ListItem>
              <ListItem button component={Link} to="/reacthookform" sx={{color:"black"}}>
                <ListItemText primary="ReactHookForm" />
              </ListItem>
              <ListItem button component={Link} to="/search" sx={{color:"black"}}>
                <ListItemText primary="Search" />
              </ListItem>
              <ListItem button component={Link} to="/project" sx={{color:"black"}}>
              <ListItemText primary="Project" />
            </ListItem>
            <ListItem button component={Link} to="/booking" sx={{color:"black"}}>
              <ListItemText primary="Booking" />
            </ListItem>
              <ListItem button onClick={handleLogout} sx={{color:"black"}}>
                <ListItemText primary="Logout" />
              </ListItem>
            </List>
          </Hidden>
        </Toolbar>
      </AppBar>
      <Hidden mdUp>
        <StyledDrawer anchor="left" open={expanded} onClose={closeNav}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 2 }}>
            <IconButton color="inherit" onClick={closeNav}>
              <CloseIcon />
            </IconButton>
          </Box>
          <List sx={{ width: '100%' }}>
            <ListItem button component={Link} to="/home" onClick={closeNav}>
              <ListItemText primary="Home" />
              <Box position="relative" top={-10}>
                <Badge badgeContent={listCount} color="error" />
              </Box>
            </ListItem>
            <ListItem button component={Link} to="/form" onClick={closeNav}>
              <ListItemText primary="Form" />
            </ListItem>
            <ListItem button component={Link} to="/reacthookform" onClick={closeNav}>
              <ListItemText primary="ReactHookForm" />
            </ListItem>
            <ListItem button component={Link} to="/search" onClick={closeNav}>
              <ListItemText primary="Search" />
            </ListItem>
            <ListItem button component={Link} to="/project" onClick={closeNav}>
              <ListItemText primary="Project" />
            </ListItem>
            <ListItem button component={Link} to="/booking" onClick={closeNav}>
              <ListItemText primary="Booking" />
            </ListItem>
            <ListItem button onClick={handleLogout}>
              <ListItemText primary="Logout" />
            </ListItem>
          </List>
        </StyledDrawer>
      </Hidden>
    </div>
  );
};

export default PrimaryNav;
