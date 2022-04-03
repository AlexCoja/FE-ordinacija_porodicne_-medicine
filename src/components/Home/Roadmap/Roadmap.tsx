import React from 'react';
import { Heading } from '../../UI/Heading';
import { Paragraph } from '../../UI/Paragraph';
import { SectionWrapper } from '../../UI/SectionWrapper';
import { RoadmapStyles } from './Roadmap.styles';
import { RoadmapConstants } from './Roadmap.constants';

export const Roadmap = () => {
  return (
    <SectionWrapper classNames="roadmap-section">
      <RoadmapStyles.Wrapper>
        <RoadmapStyles.HeadingWrapper>
          <Heading as="h4" size="l" className="roadmap__heading">
            {RoadmapConstants.ROADMAP_TITLE}
          </Heading>
        </RoadmapStyles.HeadingWrapper>

        <RoadmapStyles.Content>
          <RoadmapStyles.Blur />

          {RoadmapConstants.ROADMAP_ITEMS.map((item) => (
            <RoadmapStyles.ContentItem key={item.id}>
              <Heading
                as="h6"
                size="m"
                className="roadmap__content-item-heading"
              >
                {item.title}
              </Heading>
              {item.paragraph && (
                <Paragraph as="p" size="xl">
                  {item.paragraph}
                </Paragraph>
              )}
              {item.list && (
                <ul>
                  {item.list.map((itemList) => (
                    <li key={itemList}>{itemList}</li>
                  ))}
                </ul>
              )}
            </RoadmapStyles.ContentItem>
          ))}
        </RoadmapStyles.Content>
      </RoadmapStyles.Wrapper>
    </SectionWrapper>
  );
};
