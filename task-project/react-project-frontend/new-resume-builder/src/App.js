import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import Layout from "./components/Layout";
// import Forms from './components/Forms';
import ResumeForm from "./Pages/ResumeForm";
import Footer from "./components/Footer";
import ReactHookForm from "./Pages/ReactHookForm";
import LoginPage from "./components/LoginPage";
// import PrivateRoute from "./components/PrivateRoute";
// import ProtectedRoute from "./components/ProtectedRoute";
import NoPageFound from "./Pages/NoPageFound";
import Search from './Pages/Search';
import Project from "./Pages/Project"
import Booking from "./Pages/Booking";

function App() {
  
  const loggedIn = localStorage.getItem("isLoggedIn");
  console.log(loggedIn);

  const location = useLocation();
  const isLoginPage = location.pathname === "/";

  return (
    <>
      {!isLoginPage && <Layout />}
      {/* <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route element={<PrivateRoute />}>
          <Route path="home" element={<Home />} />
          <Route path="form" element={<ResumeForm />} />
          <Route path="form/:id" element={<ResumeForm />} />
          <Route path="reacthookform" element={<ReactHookForm />} />
          <Route path="*" element={<NoPageFound />} />
        </Route>
      </Routes> */}

      <Routes>
        <Route path="/" element={!loggedIn ? <LoginPage /> : <Outlet />} />

        <Route
          path="home"
          element={loggedIn ? <Home /> : <Navigate to="/" />}
        />
        <Route
          path="form"
          element={loggedIn ? <ResumeForm /> : <Navigate to="/" />}
        />
        <Route
          path="form/:id"
          element={loggedIn ? <ResumeForm /> : <Navigate to="/" />}
        />
        <Route
          path="reacthookform"
          element={loggedIn ? <ReactHookForm /> : <Navigate to="/" />}
        />
        <Route
          path="search"
          element={loggedIn ? <Search /> : <Navigate to="/" />}
        />
         <Route
          path="project"
          element={loggedIn ? <Project /> : <Navigate to="/" />}
        />
          <Route
          path="booking"
          element={loggedIn ? <Booking /> : <Navigate to="/" />}
        />
        <Route path="*" element={<NoPageFound />} />
        {/* <Route path="form" element={<Forms />} />
          <Route path="form/:id" element={<Forms />} /> */}
      </Routes>
      {!isLoginPage && <Footer />}
    </>
  );
}

export default App;

// const[length,setLength] = useState([]);/
