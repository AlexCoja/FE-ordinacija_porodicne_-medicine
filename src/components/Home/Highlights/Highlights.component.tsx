import React from 'react';
import { SectionWrapper } from '../../UI/SectionWrapper';
import { HighlightsStyle } from './Highlights.styels';
import { HighlightItem } from './HighlightItem/HighlightItem.component';
import HighlightsConstants from './Highlights.constants';
import { Heading } from '../../UI/Heading';
import { Paragraph } from '../../UI/Paragraph';

export const Highlights = () => {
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
          {HighlightsConstants.HIGHLIGHTS_ITEMS.map((item) => (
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
