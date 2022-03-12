import React, { useEffect, useRef } from 'react';
import { Heading } from '../UI/Heading';
import { Paragraph } from '../UI/Paragraph';
import { SectionWrapper } from '../UI/SectionWrapper';
import TokensStyles from './Tokens.styles';
import { TokensItem } from './TokensItem/';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

export const Tokens = () => {
  gsap.registerPlugin(ScrollTrigger);
  const TokensItemsList = [
    {
      title: 'MINR',
      text: 'Introducing MINR, the first Metals and Mining backed access token.'
    },
    {
      title: 'DMNR',
      text: 'DMNR, the Digital Mining (using Carbon Neutral power generation) based access token.'
    },
    {
      title: 'Paired',
      text: 'Both Access tokens will be paired to DXST and other stable coins to facilitate staking to generate yields.'
    },
    {
      title: 'Invested',
      text: 'Underlying assets that are carefully curated by the platform and voted on by the community and designed to generate revenue for users.'
    },
    {
      title: 'Staking and liquidity mining',
      text: 'Like traditional DeFi platforms staking the Access tokens will allow token holders to generate yields and provide liquidity. A choice of rewards will be on offer.'
    },
    {
      title: 'Lock / Bonus',
      text: 'Rewards from staking will be locked for weekly periods over a 12 week accumulation period.  New stakers/token holders can enter the 12 week accumulation period at any time. Up to the end of the 12 week period token holders can earn extra bonuses for staking each extra week.If not held to maturity over each week, the rewards will be lost.'
    }
  ];
  const boxRef = useRef();
  const endBoxRef = useRef();
  // wait until DOM has been rendered

  useEffect(() => {
    gsap.to(boxRef.current, {
      scrollTrigger: {
        scrub: true,
        start: 'top 30%',
        end: 'bottom 0%',
        trigger: endBoxRef.current,
        endTrigger: endBoxRef.current
      },
      height: '100%'
    });
  });

  return (
    <SectionWrapper verticalGap="xxl">
      <TokensStyles.Header>
        <Heading className="tokens__header-heading" size="xl" as="h5">
          DexStar Ecosystem Tokens
        </Heading>
        <Paragraph as="p" size="m" color="var(--primary5)">
          The Launch of DXTA, DMNR and MINR will be initially on BSC and, or
          Polygon. We are also working on various interoperability bridges.
        </Paragraph>
      </TokensStyles.Header>

      <TokensStyles.Items ref={endBoxRef}>
        <TokensStyles.GradLine ref={boxRef}></TokensStyles.GradLine>
        {TokensItemsList.map((item) => (
          <TokensItem title={item.title} text={item.text} />
        ))}
      </TokensStyles.Items>
    </SectionWrapper>
  );
};
