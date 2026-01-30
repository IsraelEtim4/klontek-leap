"use client";

import React, { use } from "react";
import Header from "../header/page";
import * as SC from "../../../style";
import RegisterCard from "../components/registerCard";
import CourseDetails from "../components/courseDetails";
import  {NextCohort}  from "../components/nextCohort";


const cyberSecurity = () => {
  return (
    <SC.Section1>
      <Header />

      <div style={{display: "flex", width: "100%", justifyContent: "space-around", alignItems: "center", padding: "2rem"}}>
        <CourseDetails
        title="Cyber Security"
        description="Cyber security is the practice of protecting systems, networks, and programs from digital attacks, ensuring the confidentiality, integrity, and availability of information. It involves implementing measures to prevent unauthorized access, data breaches, and cyber threats."
      />

      <RegisterCard/>
      </div>

      <NextCohort
      label="Next Cohort Starts"
      date="October 20, 2023"
      subtext="Enroll now to secure your spot!"

      date2="October 15, 2023"
      subtext2="Enroll now!"
      />
    </SC.Section1>
  );
};

export default cyberSecurity;
