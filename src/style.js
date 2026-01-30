import styled from "styled-components";

export const Header = styled.header`
  width: 100%;
  position: fixed;
  top: 0;
  z-index: 50;
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-around;
  align-items: center;
  color: #ffffff;
  
`;

export const Nav = styled.nav`
  display: flex;
  gap: 2rem;
  align-items: center;
`;  

export const NavLink = styled.a`
  padding: 0.3rem 1rem;
  border-radius: 0.375rem;
  color:rgb(255, 255, 255);
  text-decoration: none;  
  transition: background-color 0.2s, color 0.2s;
  &:hover { 
    background-color: #ffffff;
    color:rgb(255, 1, 1);
  }
`;  

export const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  left: 25%;
  height: fit-content;
  width: 40%;
  padding: 2vh 2vh;
  background-color: #ffffff;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;
  border-radius: 0.375rem;
  z-index: 50;
  display: grid;
  grid-template-columns: auto auto;
`;

export const Section1 = styled.section`
  width: 100%;
  height: 120vh;
  display: flex;
  // flex-direction: columns;
  justify-content: center;
  align-items: center;
  background: linear-gradient(rgba(14, 38, 118, 0.74), rgba(1, 1, 10, 0.8)),
  url("/images/course/one.jpg");
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  overflow: visible;
  position: static;
`;  

export const Course = styled.div`
  width: 50%;
  height: 100%;
  display: flex;    
  flex-direction: column;
  color: #ffffff;
  text-align: left ;
  padding: 2rem;
  // background-color: rgba(0, 0, 0, 0.5);
  border-radius: 0.5rem;
  
  h1{
    font-size: 50px;
  }
  `;

  export const registerCard = styled.div`
  width: 35%;
  height: fit-content; 
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #ffffff;
  padding: 2rem;
  background-color: rgb(255, 255, 255);
  border-radius: 0.5rem;
  font-size: 18px;
  
  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
  }
  input {
    border: 5px soliid: rgba(71, 70, 70, 0.64);
    border-radius: 5px;
    color:rgba(71, 70, 70, 0.64);
    padding-left: 10px;
    font-size: 18px;
  }
  button {
    padding: 0.5rem;
    border: none;
    border-radius: 5px;
    background-color: #004AAD;
    color: #ffffff;
    cursor: pointer;
    transition: background-color 0.2s;
  }
  button:hover {
    background-color:rgb(3, 32, 61);
  }
  h3 {
    margin-bottom: 1rem;
    color:rgb(0, 0, 0);
  }
  `;
  
  export const nextCohort = styled.div`
  position: absolute;
  bottom: -20%;
  width: 70%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  // justify-content: space-around;
  // align-items: center;
  color: #000000;
  padding: 0 2rem;
  background-color: rgb(255, 255, 255);
  border-radius: 0.5rem;
  // text-align: center;
  p {
    margin: 0.5rem 0;
  }
  h2 {
    font-size: 2rem;
    margin: 0.5rem 0;
  }
  button {
    padding: 2px 20px;
    border-radius: 5px;
    border: 2px solid #004AAD;
    color: #004AAD;
    cursor: pointer;
    height: fit-content;
    transition: background-color 0.2s;
  }
  button:hover {
    background-color: rgb(3, 32, 61);
    color: white;
  }
  // i {
  //   margin-right: 0.5rem;
  // }
  strong {
    font-weight: bold;
  }
  `;  
