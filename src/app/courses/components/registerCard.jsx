import React from "react";
import * as SC from "../../../style";

function RegisterCard() {
  return (
    <SC.registerCard>
      <h3 style={{ fontSize: "25px" }}>
        Register to learn more about the program pricing and curriculum
      </h3>
      <form>
        <span style={{ display: "flex", gap: "2rem" }}>
          <input placeholder="First Name" />
          <input placeholder="Last Name" />
        </span>
        <input placeholder="Email Address" />
        <input placeholder="Phone Number" />
        <button type="submit">Get Program Package</button>
      </form>
    </SC.registerCard>
  );
}

export default RegisterCard;
