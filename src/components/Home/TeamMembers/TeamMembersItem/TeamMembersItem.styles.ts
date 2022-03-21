import styled from 'styled-components';

const Wrapper = styled.div`
  border: 2px solid var(--primary9);
  padding: 32px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  background-color: var(--primary10);
  .team-members-item__heading {
    margin-bottom: 24px;
  }
  .team-members-item__title {
    font-weight: 700;
  }
`;

const ImageWrapper = styled.div`
  width: 144px;
  height: 144px;
  background: grey;
  margin-bottom: 32px;
  position: relative;
`;

const ImageFrame = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background: var(--gradientRedToPurple);
  img {
    position: absolute;
    width: 100%;
    bottom: 0;
    object-fit: cover;
    height: 120%;
  }
  &::before {
    content: '';
    position: absolute;
    inset: 2px;
    background-color: var(--primary10);
  }
`;

export const TeamMembersItemStyles = {
  Wrapper,
  ImageWrapper,
  ImageFrame
};
