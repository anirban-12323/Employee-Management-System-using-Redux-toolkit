import React from "react";

import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Employees from "./components/employees/Employees";
import EmployeePopup from "./components/employeePopup/EmployeePopup";
import DeletePopup from "./components/deletePopup/DeletePopup";

function App() {
  return (
    <>
      <div className=" min-h-screen w-full flex flex-col">
        <EmployeePopup />
        <DeletePopup />
        <Navbar />

        <div className="flex-1">
          <Employees />
        </div>
        <Footer />
      </div>
    </>
  );
}

export default App;
