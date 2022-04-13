import React from 'react';
import { SectionWrapper } from '../../UI/SectionWrapper';
import VissionConstants from './Vission.constants';
import { Heading } from '../../UI/Heading';
import { Paragraph } from '../../UI/Paragraph';
import { VissionStyles } from './Vission.styles';
import Image from 'next/image';
// import VissionImg from '@/assets/images/vission-image.png';
import VissionImg from '@/public/static/images/vission-cover.png';

export const Vission = () => {
  return (
    <SectionWrapper verticalGap="xxl" position="relative">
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
      <VissionStyles.VissionVisual>
        <Image layout="fill" src={VissionImg} />
      </VissionStyles.VissionVisual>
    </SectionWrapper>
  );
};
