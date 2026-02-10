import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from "./reportWebVitals";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import MainLayout from './shared/MainLayout';
import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import Contact from "./pages/contact/Contact";
import Courses from "./pages/courses/Courses";
import Location from "./components/Location";
import { CoursesProvider } from "./context/CoursesContext";
import Chat from "./pages/chat/Chat";
import Report from "./pages/report/Report";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';


const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />, // Layout cu Navbar
    children: [
      { path: '/', element: <Home /> },
      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },
      { path: '/contact', element: <Contact /> },
      { path: '/courses', element: <Courses /> },
      { path: '/chat', element: <Chat /> },
      { path: '/report/:idCourse', element: <Report /> }
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
      <CoursesProvider>
        <Location />
        <RouterProvider router={router} />
        <ToastContainer />
      </CoursesProvider>
    </React.StrictMode>
);

reportWebVitals();
