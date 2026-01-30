"use client";

import React, { use } from "react";
import Header from "../header/page";
import * as SC from "../../../style";
import RegisterCard from "../components/registerCard";
import CourseDetails from "../components/courseDetails";
import  {NextCohort}  from "../components/nextCohort";


const AI = () => {
  return (
    <SC.Section1>
      <Header />

      <div style={{display: "flex", width: "100%", justifyContent: "space-around", alignItems: "center", padding: "2rem"}}>
        <CourseDetails
        title="AI & Machine Learning"
        description="AI and Machine Learning are fields of computer science that focus on creating systems that can learn from data, identify patterns, and make decisions with minimal human intervention. AI encompasses a broad range of technologies, while Machine Learning specifically refers to algorithms that improve their performance as they are exposed to more data."
      />

      <RegisterCard/>
      </div>

      <NextCohort
      label="Next Cohort Starts"
      date="November 20th, 2023"
      subtext="Enroll now to secure your spot!"

      date2="October 15, 2023"
      subtext2="Enroll now to secure your spot!"
      />
    </SC.Section1>
  );
};

export default AI;
