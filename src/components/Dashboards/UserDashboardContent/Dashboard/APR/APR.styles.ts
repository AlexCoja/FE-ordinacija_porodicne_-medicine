import styled from 'styled-components';

const APRHeading = styled.h5`
  font-size: 22px;
  font-weight: 700;
  margin-top: 24px;
  padding-left: 27px;
`;

const APRSubheading = styled.p`
  font-size: 14px;
  font-weight: 400;
  margin-top: 8px;
  padding-left: 27px;
`;
const LinkAllTrans = styled.a`
  color: rgb(3, 137, 250);
  font-size: 14px;
  display: inline-block;
  margin-bottom: 24px;
  font-weight: 700;
  cursor: pointer;
  &:hover {
    filter: brightness(0.8);
  }
`;

export const APRStyles = {
  APRHeading,
  LinkAllTrans,
  APRSubheading
};
