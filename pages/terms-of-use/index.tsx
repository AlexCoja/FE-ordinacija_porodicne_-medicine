import React from 'react';
import { Header } from '@/components/Home/Header';
import { Footer } from '@/components/Home/Footer';
import { PageWrapper } from '@/components/UI/PageWrapper';
import TermsWrapper from '@/components/Subpages/TermsAndConditions/Terms.component';
// import { Paragraph } from '@/components/UI/Paragraph';
// import { Heading } from '@/components/UI/Heading';
// import { SectionWrapper } from '@/components/UI/SectionWrapper';
// import { TERMS_ITEMS } from './Terms.constants';

function PrivacyPolicy() {
  return (
    <PageWrapper>
      <Header></Header>
      <TermsWrapper />
      {/* <SectionWrapper classNames="vgap-all">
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
      </SectionWrapper> */}

      <Footer></Footer>
    </PageWrapper>
  );
}

export default PrivacyPolicy;
