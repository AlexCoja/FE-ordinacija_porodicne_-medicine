import React from 'react';
import { SectionWrapper } from '../UI/SectionWrapper';
import { HighlightsStyle } from './Highlights.styels';
import { HighlightItem } from './HighlightItem/HighlightItem.component';
import HighlightsConstants from './Highlights.constants';
import { Heading } from '../UI/Heading';
import { Paragraph } from '../UI/Paragraph';
import icon1 from '@/public/static/images/highlights-icons/icon-1.svg';
import icon2 from '@/public/static/images/highlights-icons/icon-2.svg';
import icon3 from '@/public/static/images/highlights-icons/icon-3.svg';
import icon4 from '@/public/static/images/highlights-icons/icon-4.svg';

export const Highlights = () => {
  const HighlightsItems = [
    {
      title: `Sustainable DeFi`,
      iconURL: icon1
    },
    {
      title: `Price Stability`,
      iconURL: icon2
    },
    {
      title: `Real Yield Farming`,
      iconURL: icon3
    },
    {
      title: `Governance Driven`,
      iconURL: icon4
    }
  ];
  return (
    <SectionWrapper verticalGap="xxl">
      <HighlightsStyle.Wrapper>
        <HighlightsStyle.HeadingWrapper>
          <Heading as="h3" size="xl" className="highlights__heading">
            {HighlightsConstants.HIGHLIGHTS_HEADING}
          </Heading>

          <Paragraph as="p" size="l" color="var(--primary5)">
            {HighlightsConstants.HIGHLIGHTS_SUBHEADING}
          </Paragraph>
        </HighlightsStyle.HeadingWrapper>

        <HighlightsStyle.Items>
          {HighlightsItems.map((item) => (
            <HighlightItem
              key={item.title}
              title={item.title}
              iconURL={item.iconURL}
            ></HighlightItem>
          ))}
        </HighlightsStyle.Items>
      </HighlightsStyle.Wrapper>
    </SectionWrapper>
  );
};
