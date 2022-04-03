import React from 'react';
import { SectionWrapper } from '../../UI/SectionWrapper';
import { TeamMembersConstants } from './TeamMembers.constants';
import { TeamMembersStyles } from './TeamMemebers.styles';
import { TeamMembersItem } from './TeamMembersItem';
import { Heading } from '../../UI/Heading';
import { ButtonPrimary } from '../../UI/ButtonPrimary';

export const TeamMembers = () => {
  return (
    <SectionWrapper verticalGap="xxl">
      <TeamMembersStyles.Wrapper>
        <TeamMembersStyles.Info>
          <Heading as="h4" size="xl" style={{ marginBottom: '56px' }}>
            Meet the team
          </Heading>
        </TeamMembersStyles.Info>
        <TeamMembersStyles.Items>
          {TeamMembersConstants.TEAM_MEMBERS.slice(0, 4).map((member) => (
            <TeamMembersItem
              key={member.name}
              name={member.name}
              title={member.title}
              desc={member.desc}
              image={member.image}
            />
          ))}
        </TeamMembersStyles.Items>
        <ButtonPrimary href="/our-team"> See all members</ButtonPrimary>
      </TeamMembersStyles.Wrapper>
    </SectionWrapper>
  );
};
