// src/components/LoginPage/LoginPage.styles.ts
import styled, { keyframes, css } from "styled-components";
import { Link } from "react-router-dom";

// Animations
const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

// Main container for the entire page
export const PageContainer = styled.div`
  background: #000000;
  width: 100%;
  height: 100vh;
  position: relative;
  overflow: hidden;
  margin: 0 auto;
  font-family: "Outfit", sans-serif;

  @media (max-width: 1440px) {
    width: 100%;
  }
`;

// Background image element
export const BackgroundImage = styled.video`
  position: absolute;
  width: 100vh;
  height: 98vh;
  right: 15%;
  
  background-size: contain;
`;

// Wrapper for the main content on the left
export const ContentWrapper = styled.div`
  
  margin-top: 80px;
  margin-left: 148px;
  display: flex;
  flex-direction: column;
`;

// "The future of Hydration is here."
export const Tagline = styled.h1`
  width: 401px;
  font-family: "Outfit";
  font-style: normal;
  font-weight: 300;
  font-size: 35px;

  color: #3ffff8;
  margin: 0;
  margin-bottom: 10px;
`;

// "Login" title
export const Title = styled.h2`
  width: 74px;
  height: 36px;
  font-family: "Outfit";
  font-style: normal;
  font-weight: 300;
  font-size: 25px;

  color: #ffffff;
  margin-bottom: 20px;
`;

export const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
`;

export const FormGroup = styled.div`
  margin-bottom: 10px;
  width: 323px;
  height: 42px;
`;

// Input fields for email and password
export const StyledInput = styled.input`
  width: 100%;
  height: 100%;
  background: #eaf9f9;
  border-radius: 5px;
  border: 1.5px solid transparent;
  padding: 10px 15px;
  font-family: "Outfit";
  font-style: normal;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
  color: #072c3d;
  box-sizing: border-box;

  &::placeholder {
    color: #072c3d;
    opacity: 0.8;
  }

  &:focus {
    outline: none;
    border-color: #3ffff8;
  }

  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }
`;

// "Forgot password?" link
export const ForgotPasswordLink = styled(Link)`
  width: 128px;
  height: 19px;
  font-family: "Outfit";
  font-style: normal;
  font-weight: 300;
  font-size: 16px;
  line-height: 120%;
  text-decoration-line: underline;
  color: #ffffff;
  margin-top: 22px;
  margin-bottom: 22px;
`;

// Primary "Login" button
export const Button = styled.button`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 9px 20px 10px;
  width: 85px;
  height: 42px;
  background: #ffffff;
  border-radius: 100px;
  border: none;
  cursor: pointer;

  font-family: "Outfit";
  font-style: normal;
  font-weight: 400;
  font-size: 18px;
  line-height: 23px;
  color: #1c1f23;
  transition: all 0.2s ease-in-out;

  &:hover:not(:disabled) {
    transform: scale(1.05);
  }

  &:disabled {
    background-color: #a0a0a0;
    cursor: not-allowed;
  }

  .spinner {
    animation: ${spin} 1s linear infinite;
  }
`;

// Container for the "Join the revolution" section
export const RegisterSection = styled.div`
  width: 322px;
  height: 158px;
  margin-top: 10px;
  margin-left: 148px;
  background: #1e1e1e;
  border-radius: 30px;
  display: flex;
  flex-direction: column;
 
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
`;

export const RegisterTitle = styled.h3`
  width: 243px;
  height: 36px;
  font-family: "Outfit";
  font-style: normal;
  font-weight: 300;
  font-size: 30px;
  line-height: 120%;
  color: #ffffff;
  margin: 0;
  text-align: center;
  margin-bottom: 20px;
`;

// "Register Now" button
export const RegisterButton = styled.button`
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 9px 20px 10px;
  width: 147px;
  height: 42px;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid #3ffff8;
  backdrop-filter: blur(10px);
  border-radius: 200px;
  cursor: pointer;

  font-family: "Outfit";
  font-style: normal;
  font-weight: 400;
  font-size: 15px;
  line-height: 23px;
  color: #3ffff8;
  transition: all 0.2s ease-in-out;

  &:hover {
      background: rgba(63, 255, 248, 0.2);
  }
`;

// Error message styling
export const FormError = styled.p`
  color: #ff4d4d;
  background-color: rgba(255, 77, 77, 0.1);
  border: 1px solid rgba(255, 77, 77, 0.2);
  border-radius: 5px;
  padding: 10px;
  margin-top: 10px;
  width: 323px;
  text-align: center;
  font-size: 14px;
  animation: ${fadeIn} 0.3s ease-in-out;
`;

export const InlineError = styled.div`
  color: #ff4d4d;
  font-size: 14px;
  padding-top: 5px;
  animation: ${fadeIn} 0.3s ease-in-out;
`;

// Footer container
export const FooterContainer = styled.footer`
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 70px;
  left: 0px;
  background: #3a7a90;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  box-sizing: border-box;

  @media (max-width: 1440px) {
    width: 100%;
  }
`;

export const FooterLinks = styled.div`
  display: flex;
  gap: 15px;
`;

export const FooterLink = styled(Link)`
  font-family: "Outfit";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 18px;
  color: #ffffff;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const FooterCopyright = styled.p`
  font-family: "Outfit";
  font-style: normal;
  font-weight: 400;
  font-size: 14px;
  line-height: 18px;
  color: #ffffff;
`;