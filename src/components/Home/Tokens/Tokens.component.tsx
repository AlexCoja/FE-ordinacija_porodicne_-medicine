import React, { useEffect, useRef } from 'react';
import { Heading } from '../../UI/Heading';
import { Paragraph } from '../../UI/Paragraph';
import { SectionWrapper } from '../../UI/SectionWrapper';
import TokensStyles from './Tokens.styles';
import { TokensItem } from './TokensItem';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { TokensConstants } from './Tokens.constants';

export const Tokens = () => {
  gsap.registerPlugin(ScrollTrigger);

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
          {TokensConstants.TOKENS_TITLE}
        </Heading>
        <Paragraph as="p" size="m" color="var(--primary5)">
          {TokensConstants.TOKENS_DESC}
        </Paragraph>
      </TokensStyles.Header>

      <TokensStyles.Items ref={endBoxRef}>
        <TokensStyles.GradLine ref={boxRef}></TokensStyles.GradLine>
        {TokensConstants.TOKENS_ITEMS_LIST.map((item) => (
          <TokensItem key={item.title} title={item.title} text={item.text} />
        ))}
      </TokensStyles.Items>
    </SectionWrapper>
  );
};
