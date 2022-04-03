import styled from 'styled-components';

const Wrapper = styled.div`
  // display: grid;
  // grid-template: auto/ 5fr 7fr;
`;

const Info = styled.div``;

const Items = styled.div`
  display: grid;
  grid-template: auto/ 1fr;
  gap: 24px;
  margin-bottom: 56px;
  @media (min-width: 900px) {
    grid-template: auto/ 1fr 1fr;
  }
`;

const Item = styled.div``;

export const TeamMembersStyles = {
  Wrapper,
  Info,
  Items,
  Item
};
