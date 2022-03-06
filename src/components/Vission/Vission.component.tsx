import React from 'react';
import { ButtonPrimary } from '../UI/ButtonPrimary';
import { SectionWrapper } from '../UI/SectionWrapper';
import VissionConstants from './Vission.constants';
import { Heading } from '../UI/Heading';
import { Paragraph } from '../UI/Paragraph';
import { VissionStyles } from './Vission.styles';
import Image from 'next/image';
import VissionImg from '../../assets/images/vission-image.png';

export const Vission = () => {
  return (
    <SectionWrapper position="relative">
      <VissionStyles.VissionGradient></VissionStyles.VissionGradient>
      <VissionStyles.WrapperTop>
        <VissionStyles.VissionCTA>
          <Heading size="l" as="h3">
            {VissionConstants.VISSION_HEADING}
          </Heading>
          <Paragraph size="l" as="p">
            {VissionConstants.VISSION_SUBHEADING}
          </Paragraph>
          <ButtonPrimary href="igor">
            {VissionConstants.BUTTON_TEXT}
          </ButtonPrimary>
        </VissionStyles.VissionCTA>

        <div>
          <Paragraph size="m" as="p">
            {VissionConstants.TEXT}
          </Paragraph>
        </div>
      </VissionStyles.WrapperTop>
      <VissionStyles.VissionVisual>
        <Image layout="fill" src={VissionImg} />
      </VissionStyles.VissionVisual>
    </SectionWrapper>
  );
};
