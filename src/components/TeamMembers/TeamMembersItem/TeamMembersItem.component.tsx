import { Heading } from '@/components/UI/Heading';
import { Paragraph } from '@/components/UI/Paragraph';
import React from 'react';
import { TeamMembersItemStyles } from './TeamMembersItem.styles';
import { TeamMembersItemProps } from './TeamMembersItem.types';

export const TeamMembersItem = ({
  name,
  title,
  desc,
  image
}: TeamMembersItemProps) => {
  return (
    <TeamMembersItemStyles.Wrapper>
      <TeamMembersItemStyles.ImageWrapper>
        <TeamMembersItemStyles.ImageFrame>
          {image ? <img src={image} /> : ''}
        </TeamMembersItemStyles.ImageFrame>
      </TeamMembersItemStyles.ImageWrapper>
      <Paragraph
        as="p"
        size="l"
        color="var(--primary5)"
        className="team-members-item__title"
      >
        {title}
      </Paragraph>
      <Heading as="h6" size="xs" className="team-members-item__heading">
        {name}
      </Heading>
      <Paragraph as="p" size="s" color="var(--primary5)">
        {desc}
      </Paragraph>
    </TeamMembersItemStyles.Wrapper>
  );
};
