import React from 'react';
// import CountUp from 'react-countup';

/* Constants */
import {
  // APR_CURRENT_VALUE,
  APR_HERO_CARD_TITLE,
  // APR_HERO_INFO_TEXT,
  APR_HERO_SUBTITLE
} from './HeroAPRCard.constants';

/* Styles */
import { HeroAPRCardStyles } from './HeroAPRCard.styles';

const HeroAPRCard = () => {
  return (
    <>
      <HeroAPRCardStyles.Wrapper>
        <HeroAPRCardStyles.Heading>
          {APR_HERO_CARD_TITLE}
        </HeroAPRCardStyles.Heading>
        <HeroAPRCardStyles.Subheading>
          {APR_HERO_SUBTITLE}
        </HeroAPRCardStyles.Subheading>
        {/* <HeroAPRCardStyles.Label>{APR_HERO_INFO_TEXT}</HeroAPRCardStyles.Label> */}
       {/*  <HeroAPRCardStyles.Amount>
          <CountUp
            start={0}
            end={APR_CURRENT_VALUE}
            duration={1.5}
            separator=","
            delay={0.3}
            decimals={2}
            decimal="."
            prefix=""
            suffix="%"
          />
        </HeroAPRCardStyles.Amount> */}
      </HeroAPRCardStyles.Wrapper>
    </>
  );
};

export default HeroAPRCard;
