import React, { useEffect, useRef, useState } from 'react';
import { HeroAPRCardStyles } from './HeroAPRCard.styles';

const HeroAPRCard = () => {
  const valueField = useRef<HTMLDivElement>(null);

  function getRandomArbitrary(min, max) {
    return Math.random() * (max - min) + min;
  }
  let valueNumber = 12;
  valueNumber = getRandomArbitrary(12, 12.4).toFixed(1);
  const [number, setNumber] = useState(valueNumber > 12.0 ? valueNumber : 12);
  //   setNumber(valueNumber > 12.0 ? valueNumber : 12);
  //   valueField.current.textContent = valueNumber > 12.0 ? valueNumber : 12;
  useEffect(() => {
    setInterval(function () {
      valueNumber = getRandomArbitrary(12, 12.4).toFixed(1);
      setNumber(valueNumber > 12.0 ? valueNumber : 12);
    }, 100000);
  });

  return (
    <>
      <HeroAPRCardStyles.Wrapper>
        <HeroAPRCardStyles.Heading>
          GREEN DIGITAL MINING
        </HeroAPRCardStyles.Heading>
        <HeroAPRCardStyles.Subheading>Live beta</HeroAPRCardStyles.Subheading>
        <HeroAPRCardStyles.Label>Avg APR</HeroAPRCardStyles.Label>
        <HeroAPRCardStyles.Amount>
          <span ref={valueField}>{number}</span>%
        </HeroAPRCardStyles.Amount>
      </HeroAPRCardStyles.Wrapper>
    </>
  );
};

export default HeroAPRCard;
