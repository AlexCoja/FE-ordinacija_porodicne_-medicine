import React from 'react';
import { Header } from '@/components/Home/Header';
import { Footer } from '@/components/Home/Footer';
import { PageWrapper } from '@/components/UI/PageWrapper';
import { Paragraph } from '@/components/UI/Paragraph';
import { Heading } from '@/components/UI/Heading';
import { SectionWrapper } from '@/components/UI/SectionWrapper';
import { TERMS_ITEMS } from './Terms.constants';

function PrivacyPolicy() {
  return (
    <PageWrapper>
      <Header></Header>
      <SectionWrapper>
        {TERMS_ITEMS.map((item) => (
          <div>
            <Heading as="h1" size="s">
              {item.title}
            </Heading>
            <Paragraph as="p" size="m">
              {item.desc}
            </Paragraph>
            <ul></ul>
          </div>
        ))}
      </SectionWrapper>
      <SectionWrapper classNames="vgap-all">
        <Heading as="h1" size="xl">
          Terms of use
        </Heading>
        <Paragraph as="p" size="m">
          This page tells you the terms on which you may use this website
          (www.DexStar.io) and mobile applications (the “Site”). By using this
          Site, you indicate that you accept these terms of use and that you
          agree to abide by them. If you do not agree to these terms of use,
          please refrain from using this Site.
        </Paragraph>
        <Heading as="h1" size="s">
          Information About Us
        </Heading>
        <Paragraph as="p" size="m">
          www.DexStar.to is a Site operated by Dexstar Services Pte Ltd (“We”).
          We are registered in Singapore under company and have our registered
          office at 36 Robinson Road, WeWork Cityhouse #02-01, Singapore 068877.
        </Paragraph>
        <Heading as="h1" size="s">
          Accessing Our Site
        </Heading>
        <Paragraph as="p" size="m">
          Access to this Site is permitted on a temporary basis, and we reserve
          the right to withdraw or amend the service we provide on this Site
          without notice. We will not be liable if for any reason our site is
          unavailable at any time or for any period. <br></br> <br></br> From
          time to time, we may restrict your access to some or all of this Site.
          <br></br> <br></br> You are responsible for making all arrangements
          necessary for you to have access to this Site. You are also
          responsible for ensuring that all persons who access this Site through
          your internet connection are aware of these terms, and that they
          comply with them.<br></br> <br></br> You are responsible for making
          all arrangements necessary for you to have access to this Site. You
          are also responsible for ensuring that all persons who access this
          Site through your internet connection are aware of these terms, and
          that they comply with them.
        </Paragraph>
        <Heading as="h1" size="s">
          Intellectual Property Rights
        </Heading>
        <Paragraph as="p" size="m">
          We are the owner or the licensee of all intellectual property rights
          in this Site, and in the material published on it. Those works are
          protected by copyright laws and treaties around the world. All such
          rights are reserved.
          <br />
          <br />
          You must not print off copies or download any extracts from any part
          of the Site unless expressly authorised by us to do so.
          <br />
          <br />
          If you print off, copy or download any part of our site in breach of
          these terms of use, your right to use our site will cease immediately
          and you must, at our option, return or destroy any copies of the
          materials you have made.
          <br />
          <br />
          We are not responsible for content posted by third parties on our
          website (including content posted by investees and investors),
          including the content of pitches, pitch videos, images and content in
          the discussions. If you believe that any content on our site infringes
          your intellectual property rights, please send a letter to the address
          below for the attention of the General Counsel with the following
          information: (i) evidence of your ownership; (ii) the exact location
          of the infringing content and any copies. We will review your notice
          and take appropriate action, including removing such content where
          appropriate. The address for notices under this provision is: <br />
          <br />
          General Counsel 36 Robinson Road, WeWork Cityhouse #02-01, Singapore
          068877
        </Paragraph>
        <Heading as="h1" size="s">
          Reliance On Information Posted
        </Heading>
        <Paragraph as="p" size="m">
          Commentary and other materials posted on this Site are not intended to
          amount to advice. We are not liable or responsible for any reliance
          placed on such materials by you or anyone who you may inform of any of
          its contents.
        </Paragraph>
        <Heading as="h1" size="s">
          Changes To The Site
        </Heading>
        <Paragraph as="p" size="m">
          We aim to update this Site regularly, and may change the content at
          any time. If the need arises, we may suspend access to the Site, or
          close it indefinitely. Any of the material on this Site may be out of
          date at any given time, and we are under no obligation to update such
          material.
        </Paragraph>

        <Heading as="h1" size="s">
          Our liability
        </Heading>
        <Paragraph as="p" size="m">
          The material displayed on this Site is provided without any
          guarantees, conditions or warranties as to its accuracy. To the extent
          permitted by law, we, other members of our group of companies and
          third parties connected to us hereby expressly exclude:
          <br /> <br />
          - All conditions, warranties and other terms which might otherwise be
          implied by statute, common law or the law of equity.
          <br /> <br />
          - Any liability for any direct, indirect or consequential loss or
          damage incurred by any user in connection with our site or in
          connection with the use, inability to use, or results or the use of
          this Site, any websites linked to it and any materials posted on it,
          including, without limitation any liability for: <br /> <br />
          <ul>
            <li>Loss of business;</li>

            <li>Loss of profits or contracts;</li>

            <li>Loss of anticipated savings;</li>

            <li>Loss of data;</li>

            <li>Loss of goodwill;</li>

            <li>Wasted management or office time;</li>

            <li>
              and for any other loss or damage of any kind, however arising and
              whether caused by tort (including negligence), breach of contract
              or otherwise, even if foreseeable.
            </li>
          </ul>
          <br /> <br />
          This does not affect our liability for death or personal injury
          arising from our negligence, nor our liability for fraud or fraudulent
          misrepresentation, nor any other liability which cannot be excluded or
          limited under applicable law.
        </Paragraph>

        <Heading as="h1" size="s">
          Information About You And Your Visits To Our Site
        </Heading>
        <Paragraph as="p" size="m">
          We process information about you in accordance with our Privacy
          Policy. By using this Site, you consent to such processing and you
          warrant that all data provided by you is accurate.
        </Paragraph>
        <Heading as="h1" size="s">
          Viruses, Hacking and Other Offences
        </Heading>
        <Paragraph as="p" size="m">
          You must not misuse this Site by knowingly introducing viruses,
          trojans, worms, logic bombs or other material which is malicious or
          technologically harmful (together “Viruses”). You must not attempt to
          gain unauthorised access to our site, the server on which our site is
          stored or any server, computer or database connected to this Site. You
          must not attack this Site via a denial-of-service attack.
          <br /> <br />
          By breaching this provision, you may commit a criminal offence under
          the Computer Misuse Act 1990. We will report any such breach to the
          relevant law enforcement authorities and we will co-operate with those
          authorities by disclosing your identity to them. In the event of such
          a breach, your rights to use this Site will cease immediately.
          <br /> <br />
          We will not be liable for any loss or damage caused by a
          denial-of-service attack or Viruses that may infect your computer
          equipment, computer programs, data or other proprietary material due
          to your use of this Site or to your downloading of any material posted
          on it, or on any website linked to it.
        </Paragraph>

        <Heading as="h1" size="s">
          Linking To Our Site And Scraping
        </Heading>
        <Paragraph as="p" size="m">
          You may not link to this Site without our prior written permission.
          <br /> <br />
          You may not scrape content from this site and repost such content,
          either manually or automatically, without Gravitas International’s
          prior written consent.
          <br /> <br />
          This site must not be framed on any other site without our prior
          written permission. We reserve the right to withdraw linking, scraping
          and framing permission without notice. <br /> <br />
          If you wish to make any use of material on this Site other than that
          set out above, please address your request to info@DexStar.io.
        </Paragraph>
        <Heading as="h1" size="s">
          Links From Our Site
        </Heading>
        <Paragraph as="p" size="m">
          Where this Site links to other sites and resources provided by third
          parties, these links are provided for your information only. We have
          no control over the contents of those sites or resources, and accept
          no responsibility for them or for any loss or damage that may arise
          from your use of them.
        </Paragraph>
        <Heading as="h1" size="s">
          Jurisdiction And Applicable Law
        </Heading>
        <Paragraph as="p" size="m">
          The English courts will have non-exclusive jurisdiction over any claim
          arising from, or related to, a visit to our site although we retain
          the right to bring proceedings against you for breach of these
          conditions in your country of residence or any other relevant country.
          These terms of use are governed by English law.
        </Paragraph>
        <Heading as="h1" size="s">
          Trademarks
        </Heading>
        <Paragraph as="p" size="m">
          DexStar is the Trade Name belonging to Dexstar Services Pte Ltd and
          Bitmatrix Holdings Ltd and their associated companies.
        </Paragraph>
        <Heading as="h1" size="s">
          Variations
        </Heading>
        <Paragraph as="p" size="m">
          We may revise these terms of use at any time by amending this page.
          You are expected to check this page from time to time to take notice
          of any changes we make, as they are binding on you.
        </Paragraph>
        <Heading as="h1" size="s">
          Your concerns
        </Heading>
        <Paragraph as="p" size="m">
          If you have any concerns about material which appears on our site,
          please contact info@DexStar.io. Thank you for visiting our site.
        </Paragraph>
        <Heading as="h1" size="s">
          Important Notice And Legal Disclaimer
        </Heading>
        <Paragraph as="p" size="m">
          PLEASE READ THIS SECTION CAREFULLY, AND IF YOU ARE IN ANY DOUBT AS TO
          THE ACTION YOU SHOULD TAKE, YOU SHOULD CONSULT YOUR LEGAL, FINANCIAL,
          TAX OR OTHER PROFESSIONAL ADVISOR(S). The DXST, DMNR and MINR Tokens
          are not intended to constitute securities in any jurisdiction. The
          White Paper (or this short-form document) is not a prospectus or offer
          document of any sort and is not intended to constitute an offer of
          securities or a solicitation for investment in securities in any
          jurisdiction. The White Paper (or this short-form document) does not
          constitute nor form part of any opinion on any advice to sell, or any
          solicitation of any offer by the distributor/vendor of the tokens (the
          “Distributor”) to purchase any tokens nor shall it or any part of it
          or the fact of its presentation form the basis of, or be relied upon
          in connection with, any contract or investment decision. The
          Distributor is an affiliate of DexStar Services Pte. Ltd. (“DEXSTAR”),
          and will deploy all proceeds of sale of the tokens to fund the DEXSTAR
          cryptocurrency project, businesses and operations, as described in the
          White Paper. Any agreement between the Distributor and you as a
          purchaser, and in relation to any sale and purchase of DXST, DMNR and
          MINR Tokens is to be governed by only a separate document setting out
          the terms and conditions (the “T&Cs”) of such agreement. In the event
          of any inconsistencies between the said separate document and the
          White Paper (or this short-form document), the former shall prevail.
          No regulatory authority has examined or approved of any of the
          information set out in the White Paper (or this short-form document).
          No such action has been nor will be taken under the laws, regulatory
          requirements or rules of any jurisdiction. The publication,
          distribution or dissemination of the White Paper (or this short-form
          document) does not imply that the applicable laws, regulatory
          requirements or rules have been complied with. There are risks and
          uncertainties associated with DEXSTAR and/or the Distributor and their
          respective businesses and operations, the DXST Tokens, the DEXSTAR
          Initial Token Sale and the DEXSTAR Project offerings (each as referred
          to in the White Paper). The White Paper (or this short-form document),
          any part thereof and any copy thereof must not be taken or transmitted
          to any country where distribution or dissemination of the White Paper
          (or this short-form document) is prohibited or restricted. No part of
          the White Paper (or this short-form document) is to be reproduced,
          distributed or disseminated without including this section and Legal
          Disclaimers at the end of the White Paper.
        </Paragraph>
      </SectionWrapper>

      <Footer></Footer>
    </PageWrapper>
  );
}

export default PrivacyPolicy;
