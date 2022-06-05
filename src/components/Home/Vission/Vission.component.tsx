import React from 'react';
import Image from 'next/image';

/* Components */
import { SectionWrapper } from '../../UI/SectionWrapper';
import { Heading } from '../../UI/Heading';
import { Paragraph } from '../../UI/Paragraph';

/* Constants */
import VissionConstants from './Vission.constants';

/* Styles */
import { VissionStyles } from './Vission.styles';

/* Assets */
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
          <Image
            layout="responsive"
            loading="eager"
            src={VissionImg}
            width={'100%'}
            height={'30%'}
            priority
          />
        </VissionStyles.VissionVisual>
      </SectionWrapper>
    </>
  );
};
