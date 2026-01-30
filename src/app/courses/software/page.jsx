"use client";

import React, { use } from "react";
import Header from "../header/page";
import * as SC from "../../../style";
import RegisterCard from "../components/registerCard";
import CourseDetails from "../components/courseDetails";
import  {NextCohort}  from "../components/nextCohort";


const SoftwareDevelopment = () => {
  return (
    <SC.Section1>
      <Header />

      <div style={{display: "flex", width: "100%", justifyContent: "space-around", alignItems: "center", padding: "2rem"}}>
        <CourseDetails
        title="Software Development"
        description="Software development is the process of designing, creating, testing, and maintaining software applications. It involves a series of steps including requirements gathering, system design, coding, testing, deployment, and maintenance. Software developers use various programming languages and tools to build software that meets user needs and business requirements."
      />

      <RegisterCard/>
      </div>

      <NextCohort
      label="Next Cohort Starts"
      date="June 1, 2023"
      subtext="Enroll now!"

      date2="October 15, 2023"
      subtext2="Enroll now to secure your spot!"
      />
    </SC.Section1>
  );
};

export default SoftwareDevelopment;
