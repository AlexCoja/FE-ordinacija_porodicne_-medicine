import React from 'react';
import { SectionWrapper } from '../../UI/SectionWrapper';
import VissionConstants from './Vission.constants';
import { Heading } from '../../UI/Heading';
import { Paragraph } from '../../UI/Paragraph';
import { VissionStyles } from './Vission.styles';
import VissionImg from '@/public/static/images/vission.png';

export const Vission = () => {
  return (
    <>
      <SectionWrapper position="relative">
        <VissionStyles.VissionGradient></VissionStyles.VissionGradient>
        <VissionStyles.WrapperTop>
          <VissionStyles.VissionCTA>
            <Heading size="xl" as="h3">
              {VissionConstants.VISSION_HEADING}
            </Heading>
            <Paragraph size="xl" as="p">
              {VissionConstants.VISSION_SUBHEADING}
            </Paragraph>
          </VissionStyles.VissionCTA>

          <div>
            <Paragraph size="m" as="p">
              {VissionConstants.TEXT_1}
            </Paragraph>
          </div>
        </VissionStyles.WrapperTop>
      </SectionWrapper>
      <SectionWrapper
        verticalGap="xxl"
        position="relative"
        style={{ backgroundColor: 'transparent' }}
      >
        <VissionStyles.VissionVisual>
          <img src={VissionImg} />
        </VissionStyles.VissionVisual>
      </SectionWrapper>
    </>
  );
};
