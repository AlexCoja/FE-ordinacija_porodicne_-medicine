import React from 'react';
import { Heading } from '../../UI/Heading';
import { Paragraph } from '../../UI/Paragraph';
import { SectionWrapper } from '../../UI/SectionWrapper';
import { OurTeamStyles } from './OurTeam.styles';
import { TeamMembersConstants } from '../TeamMembers/TeamMembers.constants';
import { TeamMembersItem } from '../TeamMembers/TeamMembersItem';

export const OurTeam = () => {
  return (
    <>
      <SectionWrapper>
        <OurTeamStyles.Hero>
          <Heading as="h1" size="xl" style={{ marginBottom: '24px' }}>
            Our team
          </Heading>
          <Paragraph as="p" size="l">
            We have assembled an expert team with fantastic credentials, from
            both traditional finance and crypto. This will enable us to develop
            DexStar as one of the leading blue chip projects dealing with Real
            World Assets on the blockchain.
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
