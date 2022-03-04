import React from 'react';
import { SectionWrapper } from '../UI/SectionWrapper';
import { HighlightsStyle } from './Highlights.styels';
import { HighlightItem } from './HighlightItem/HighlightItem.component';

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
          <h1>DexStar Access Tokens</h1>
          <p>Creating access to the Real World</p>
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
