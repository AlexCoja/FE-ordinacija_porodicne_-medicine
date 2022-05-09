import React from 'react';
import { HeroAPRCardStyles } from './HeroAPRCard.styles';

const HeroAPRCard = () => {
  return (
    <>
      <HeroAPRCardStyles.Wrapper>
        <HeroAPRCardStyles.Heading>
          GREEN DIGITAL MINING
        </HeroAPRCardStyles.Heading>
        <HeroAPRCardStyles.Subheading>Live beta</HeroAPRCardStyles.Subheading>
        <HeroAPRCardStyles.Label>Avg APR</HeroAPRCardStyles.Label>
        <HeroAPRCardStyles.Amount>14.3%</HeroAPRCardStyles.Amount>
      </HeroAPRCardStyles.Wrapper>
    </>
  );
};

export default HeroAPRCard;
