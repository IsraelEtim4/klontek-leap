"use client";

import React, { use } from "react";
import Header from "../header/page";
import * as SC from "../../../style";
import RegisterCard from "../components/registerCard";
import CourseDetails from "../components/courseDetails";
import  {NextCohort}  from "../components/nextCohort";


const cloudComputing = () => {
  return (
    <SC.Section1>
      <Header />

      <div style={{display: "flex", width: "100%", justifyContent: "space-around", alignItems: "center", padding: "2rem"}}>
        <CourseDetails
        title="Cloud Computing"
        description="Cloud computing is the delivery of computing services over the internet, enabling on-demand access to a shared pool of resources, including servers, storage, databases, networking, software, and analytics."
      />

      <RegisterCard/>
      </div>

      <NextCohort
      label="Next Cohort Starts"
      date="October 15, 2023"
      subtext="Enroll now to secure your spot!"

      date2="October 15, 2023"
      subtext2="Enroll now to secure your spot!"
      />
    </SC.Section1>
  );
};

export default cloudComputing;
