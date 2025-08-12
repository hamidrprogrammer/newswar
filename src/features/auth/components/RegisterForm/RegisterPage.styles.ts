// src/features/auth/components/RegisterPage/RegisterPage.styles.ts
import styled, { keyframes, css } from "styled-components";
import { Link } from "react-router-dom";

// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

// Layout
export const PageContainer = styled.div`
  display: flex;
  min-height: 100vh;
  width: 100%;
  background-color: #f0f4f8;
`;

export const Panel = styled.div<{ variant: "visual" | "form" }>`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 4rem;
  box-sizing: border-box;

  ${({ variant }) =>
    variant === "visual" &&
    css`
      background: linear-gradient(160deg, #072c3d 0%, #0abfbc 100%);
      color: white;
      text-align: center;
      @media (max-width: 992px) {
        display: none;
      }
    `}

  ${({ variant }) =>
    variant === "form" &&
    css`
      background-color: #ffffff;
      overflow-y: auto;
    `}
`;

export const LogoContainer = styled.div`
  /* Add your logo styles here */
  margin-bottom: 2rem;
`;

export const Tagline = styled.h1`
  font-size: 2.5rem;
  font-weight: 300;
  line-height: 1.3;
  margin: 0;
  max-width: 400px;
`;

// Form
export const FormContainer = styled.div`
  width: 100%;
  max-width: 700px;
  animation: ${fadeIn} 0.5s ease-out;
`;

export const Title = styled.h2`
  font-size: 2.5rem;
  font-weight: 300;
  color: #072c3d;
  margin-bottom: 2rem;
`;

export const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const FormRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
`;

export const FullWidth = styled.div`
  flex: 1 1 100%;
`;

export const HalfWidth = styled.div`
  flex: 1 1 calc(50% - 0.75rem);
  min-width: 250px;
`;

export const Label = styled.label`
  display: block;
  font-weight: 500;
  color: #334e68;
  margin-bottom: 0.5rem;
`;

const inputStyles = css`
  width: 100%;
  padding: 0.875rem 1rem;
  border: 1px solid #dce5ec;
  border-radius: 8px;
  background-color: #f0f4f8;
  font-family: inherit;
  font-size: 1rem;
  color: #072c3d;
  box-sizing: border-box;
  transition: all 0.2s ease-in-out;

  &::placeholder {
    color: #829ab1;
  }

  &:focus {
    outline: none;
    border-color: #0abfbc;
    background-color: white;
    box-shadow: 0 0 0 3px rgba(10, 191, 188, 0.2);
  }
`;

export const StyledInput = styled.input`
  ${inputStyles}
`;

export const StyledSelect = styled.select`
  ${inputStyles}
  appearance: none;
  background-image: url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23829AB1%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E');
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 0.65em auto;
  padding-right: 2.5rem;
`;

export const CheckboxLable = styled.div`
  display: flex;
  align-items: center;
  margin-top: 1rem;
  color: #334e68;
  
  label {
    margin-left: 0.5rem;
    font-size: 0.9rem;
    line-height: 1.5;
  }
`;

export const ErrorMessage = styled.p`
  color: #e53e3e;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  animation: ${fadeIn} 0.2s;
`;

export const FormError = styled.div`
  color: #e53e3e;
  background-color: rgba(229, 62, 62, 0.1);
  border: 1px solid rgba(229, 62, 62, 0.2);
  border-radius: 8px;
  padding: 1rem;
  margin-top: 1rem;
  text-align: center;
  font-size: 0.9rem;
  animation: ${fadeIn} 0.3s ease-in-out;
`;

export const Button = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 1rem;
  font-size: 1rem;
  font-weight: 600;
  color: white;
  background: linear-gradient(90deg, #0abfbc, #072c3d);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 50px;

  &:hover:not(:disabled) {
    opacity: 0.9;
    box-shadow: 0 4px 15px rgba(10, 191, 188, 0.3);
  }

  &:disabled {
    background: #a0aec0;
    cursor: not-allowed;
  }

  .spinner {
    animation: ${spin} 1s linear infinite;
  }
`;

export const FooterText = styled.p`
  text-align: center;
  margin-top: 2rem;
  color: #4a5568;
`;

export const LinkSpan = styled.span`
  color: #0abfbc;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;
