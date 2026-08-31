import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Crud from "./Component/Crud";
import Home from "./Component/Home";
import About from "./Component/About";
import Skill from "./Component/Skill";
import Contact from "./Component/Contact";
import Statemanagement from "./Component/Statemanagement";
import Functionality from "./Component/Functionality";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  RouterContextProvider,
} from "react-router-dom";
import NotFound from "./Component/NotFound";
import Login from "./Component/Login";
import ProtectedRoute from "./Component/ProtectedRoute";
import Assemble from "./Component/Assemble";
import Dashboard from "./Component/Dashboard";
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Assemble />}>
              <Route index element={<Dashboard/>}/>
              <Route path="home" element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="skill" element={<Skill />} />
         
            </Route>
          </Route>
              <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
