import React from 'react';
import { SectionWrapper } from '@/components/UI/SectionWrapper';
import { Heading } from '@/components/UI/Heading';
import { Paragraph } from '@/components/UI/Paragraph';
import { TERMS_ITEMS } from './Terms.constants';

const TermsWrapper = () => {
  return (
    <SectionWrapper classNames="vgap-all">
      {TERMS_ITEMS.map((item) => (
        <div key={item.title}>
          <Heading as="h1" size="s">
            {item.title}
          </Heading>
          <Paragraph as="p" size="m">
            {item.desc}
          </Paragraph>
          {item.list && (
            <Paragraph as="p" size="m">
              <ul>
                {item.list.map((itemList) => (
                  <li key={itemList}>{itemList}</li>
                ))}
              </ul>
            </Paragraph>
          )}
        </div>
      ))}
    </SectionWrapper>
  );
};

export default TermsWrapper;
