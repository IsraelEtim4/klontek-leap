"use client";

import React, { use } from "react";
import Header from "../header/page";
import * as SC from "../../../style";
import RegisterCard from "../components/registerCard";
import CourseDetails from "../components/courseDetails";
import  {NextCohort}  from "../components/nextCohort";


const blockChain = () => {
  return (
    <SC.Section1>
      <Header />

      <div style={{display: "flex", width: "100%", justifyContent: "space-around", alignItems: "center", padding: "2rem"}}>
        <CourseDetails
        title="Blockchain Technology"
        description="Blockchain technology is a decentralized digital ledger system that securely records transactions across multiple computers. It ensures transparency, security, and immutability of data by allowing participants to verify and audit transactions without the need for a central authority. This technology underpins cryptocurrencies like Bitcoin and has applications in various industries, including finance, supply chain, and healthcare."
      />

      <RegisterCard/>
      </div>

      <NextCohort
      label="Next Cohort Starts"
      date="June 15, 2023"
      subtext="Enroll now!"

      date2="September 15, 2023"
      subtext2="Enroll now to secure your spot!"
      />
    </SC.Section1>
  );
};

export default blockChain;
