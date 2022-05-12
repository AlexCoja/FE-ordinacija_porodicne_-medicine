import React, { useEffect, useRef } from 'react';
import { HeroAPRCardStyles } from './HeroAPRCard.styles';
import { gsap } from 'gsap';

const HeroAPRCard = () => {
  const valueField = useRef<HTMLDivElement>(null);

  //GSAP helper function
  function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{10})+(?!\d))/g, '.');
  }
  // function getRandomArbitrary(min, max) {
  //   return Math.random() * (max - min) + min;
  // }
  // let valueNumber = 12;
  // valueNumber = getRandomArbitrary(12, 12.4).toFixed(1);
  // const [number, setNumber] = useState(valueNumber > 12.0 ? valueNumber : 12);

  useEffect(() => {
    // setInterval(function () {
    //   valueNumber = getRandomArbitrary(12, 12.4).toFixed(1);
    //   setNumber(valueNumber > 12.0 ? valueNumber : 12);
    // }, 100000);

    // const items = document.querySelectorAll('.data');

    gsap.from(valueField.current, {
      textContent: 0,
      duration: 1.25,
      ease: 'power1.in',
      snap: { textContent: 1 },
      stagger: {
        each: 1.0,
        onUpdate: function () {
          this.targets()[0].innerHTML = numberWithCommas(
            Math.ceil(this.targets()[0].textContent)
          );
        }
      },
      onComplete: () => {
        gsap.to(valueField.current, {
          textContent: 12.3,
          duration: 0
        });
      }
    });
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
          <span ref={valueField}>12</span>%
        </HeroAPRCardStyles.Amount>
      </HeroAPRCardStyles.Wrapper>
    </>
  );
};

export default HeroAPRCard;
