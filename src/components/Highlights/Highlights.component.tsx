import React from 'react';
import { SectionWrapper } from '../UI/SectionWrapper';
import { HighlightsStyle } from './Highlights.styels';
import { HighlightItem } from './HighlightItem/HighlightItem.component';
import HighlightsConstants from './Highlights.constants';

export const Highlights = () => {
  const HighlightsItems = [
    {
      title: `Sustainable DeFi`
    },
    {
      title: `Price Stability`
    },
    {
      title: `Real Yield Farming`
    },
    {
      title: `Governance Driven`
    }
  ];
  return (
    <SectionWrapper>
      <HighlightsStyle.Wrapper>
        <HighlightsStyle.HeadingWrapper>
          <h1>{HighlightsConstants.HIGHLIGHTS_HEADING}</h1>
          <p>{HighlightsConstants.HIGHLIGHTS_SUBHEADING}</p>
        </HighlightsStyle.HeadingWrapper>

        <HighlightsStyle.Items>
          {HighlightsItems.map((item) => (
            <HighlightItem title={item.title}></HighlightItem>
          ))}
        </HighlightsStyle.Items>
      </HighlightsStyle.Wrapper>
    </SectionWrapper>
  );
};
