"use client";

import React, { use } from "react";
import Header from "../header/page";
import * as SC from "../../../style";
import RegisterCard from "../components/registerCard";
import CourseDetails from "../components/courseDetails";
import  {NextCohort}  from "../components/nextCohort";


const Web3 = () => {
  return (
    <SC.Section1>
      <Header />

      <div style={{display: "flex", width: "100%", justifyContent: "space-around", alignItems: "center", padding: "2rem"}}>
        <CourseDetails
        title="Web3 Development"
        description="Web3 development refers to the creation of decentralized applications (dApps) that run on blockchain technology. It involves using smart contracts, decentralized protocols, and peer-to-peer networks to build applications that are transparent, secure, and resistant to censorship. Web3 developers work with technologies like Ethereum, IPFS, and various blockchain frameworks to create innovative solutions in finance, gaming, social media, and more."
      />

      <RegisterCard/>
      </div>

      <NextCohort
      label="Next Cohort Starts"
      date="October 15, 2023"
      subtext="Enroll now to secure your spot!"

      date2="October 15, 2023"
      subtext2="Enroll now!"
      />
    </SC.Section1>
  );
};

export default Web3;
