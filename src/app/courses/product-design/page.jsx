"use client";

import React, { use } from "react";
import Header from "../header/page";
import * as SC from "../../../style";
import RegisterCard from "../components/registerCard";
import CourseDetails from "../components/courseDetails";
import  {NextCohort}  from "../components/nextCohort";


const productDesign = () => {
  return (
    <SC.Section1>
      <Header />

      <div style={{display: "flex", width: "100%", justifyContent: "space-around", alignItems: "center", padding: "2rem"}}>
        <CourseDetails
        title="Product Design"
        description="Product design is the process of creating and developing new products or improving existing ones to meet user needs and market demands. It involves research, ideation, prototyping, and testing to ensure that the final product is functional, aesthetically pleasing, and user-friendly. Product designers consider factors such as usability, materials, manufacturing processes, and sustainability in their designs."
      />

      <RegisterCard/>
      </div>

      <NextCohort
      label="Next Cohort Starts"
      date="July 5th, 2023"
      subtext="Enroll now to secure your spot!"

      date2="Aughust 15, 2023"
      subtext2="Enroll!"
      />
    </SC.Section1>
  );
};

export default productDesign;
