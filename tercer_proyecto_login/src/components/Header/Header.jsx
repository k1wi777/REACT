import React from "react";
// import './Header.css';
// import styles from "./Header.module.css";
import styled from "styled-components"; //styled components

import wonkaLogo from "../../assets/WonkaLogo.png";

const StyledHeader = styled.header`
  width: 100%;
  padding: 20px;
  background-color: #684fa3;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.1);

  & img {
  width: 140px;
  margin-left: 40px;
  }
`;


const ButtonRegister = styled.button`
  background-color: ${({ primary, bgColor = "purple" }) =>
    primary ? bgColor : "#ccc"};
  color: #5c5a72;
  border: 1px solid #e3d7ff;
  padding: ${(props) =>{
     switch (props.size) {
        case 'small':
            return '5px 10px';
        case 'large':
            return '15px 30px';
        default:
            return '10px 20px';
     }
  }};
  border-radius: 10px;
  cursor: pointer;
  margin-left: 40px;
  transition: 0.5s ease-in all;

  &:hover {
    border-radius: 25px;
    border: 1px solid black;
  }
`;
// propiedades por defecto a un styled components
/* ButtonRegister.defaultProps = {
  bgColor: '#5c5a72',
}; */

const Header = () => {
  return (
    <StyledHeader>
      {/* {<header className={styles.header}>} */}
      <img src={wonkaLogo} alt="wonka logo" />
      <div className="register">
        <ButtonRegister  >register</ButtonRegister>
        {/* <button className={styles.registerButton}>register</button> */}
      </div>
      {/* {</header>} */}
    </StyledHeader>
  );
};

export default Header;
