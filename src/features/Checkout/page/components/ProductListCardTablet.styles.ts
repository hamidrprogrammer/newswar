import styled from "styled-components";

export const Card = styled.div`
  background: #ffffff;
  border-radius: 20px;
  padding: 24px;
  display: grid;
  grid-template-columns: 150px 1fr auto;
  grid-auto-rows: min-content;
  gap: 24px;
  width: 100%;
  margin-bottom:10px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

export const Header = styled.div`
  grid-column: 1 / -1;
`;

export const Title = styled.h3`
  margin: 0 0 12px 0;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
  color: #072C3D;
`;

export const Divider = styled.hr`
  margin: 0;
  border: none;
  border-top: 1px solid #BBE4EC;
`;

export const Thumb = styled.div`
  width: 150px;
  height: 150px;
  border-radius: 5px;
  background: #ECFAFA;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  img { width: 100%; height: 100%; object-fit: contain; }

  @media (max-width: 860px) {
    width: 120px;
    height: 120px;
  }
`;

export const DetailsCol = styled.div`
  display: grid;
  align-content: start;
  row-gap: 6px;
`;

export const Name = styled.div`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 18px;
  line-height: 120%;
  color: #072C3D;
`;

export const Muted = styled.div`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
  color: #A7B1B9;
`;

export const Value = styled.span`
  color: #072C3D;
`;

export const Row = styled.div`
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
  color: #A7B1B9;

  & > ${Value} {
    margin-left: 10px;
  }
`;

export const EditLink = styled.button`
  background: none;
  border: none;
  padding: 0;
  margin-left: 8px;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
  color: #60C9DA;
  text-decoration: underline;
  cursor: pointer;
`;

export const MetaCol = styled.div`
  display: grid;
  align-content: start;
  row-gap: 8px;
  min-width: 160px;

  @media (max-width: 860px) {
    grid-column: 1 / -1;
  }
`;

export const MetaRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
  color: #A7B1B9;

  span:last-child {
    color: #072C3D;
  }
`;

export const UpdateLink = styled.button`
  background: none;
  border: none;
  padding: 0;
  margin-left: 8px;
  font-family: 'Outfit', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 120%;
  color: #60C9DA;
  text-decoration: underline;
  cursor: pointer;
`;
