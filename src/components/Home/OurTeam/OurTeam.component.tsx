import React from 'react';
import { Heading } from '../../UI/Heading';
import { Paragraph } from '../../UI/Paragraph';
import { SectionWrapper } from '../../UI/SectionWrapper';
import { OurTeamStyles } from './OurTeam.styles';
import { TeamMembersConstants } from '../TeamMembers/TeamMembers.constants';
import { TeamMembersItem } from '../TeamMembers/TeamMembersItem';
import { OUR_TEAM_HEADING, OUR_TEAM_DESC } from './OurTeam.constants';

export const OurTeam = () => {
  return (
    <>
      <SectionWrapper>
        <OurTeamStyles.Hero>
          <Heading as="h1" size="xl" style={{ marginBottom: '24px' }}>
            {OUR_TEAM_HEADING}
          </Heading>
          <Paragraph as="p" size="l">
            {OUR_TEAM_DESC}
          </Paragraph>
        </OurTeamStyles.Hero>
      </SectionWrapper>
      <OurTeamStyles.ListingWrapper>
        <OurTeamStyles.ListingGradient />
        <OurTeamStyles.ListingInner>
          {TeamMembersConstants.TEAM_MEMBERS.map((member) => (
            <TeamMembersItem
              key={member.name}
              name={member.name}
              title={member.title}
              desc={member.desc}
              image={member.image}
            />
          ))}
        </OurTeamStyles.ListingInner>
      </OurTeamStyles.ListingWrapper>
    </>
  );
};
