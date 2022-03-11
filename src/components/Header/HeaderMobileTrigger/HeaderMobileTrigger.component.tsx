import React, { useState } from 'react';
import { HeaderMobileTriggerStyles } from './HeaderMobileTrigger.styles';
export const HeaderMobileTrigger = (props) => {
  // const [isNavActive, setIsNavActive] = useState(false);

  const activateNavHandler = function () {
    props.showMenuFunction();
  };
  return (
    <HeaderMobileTriggerStyles.Wrapper onClick={activateNavHandler}>
      <HeaderMobileTriggerStyles.Inner>
        <HeaderMobileTriggerStyles.Line />
        <HeaderMobileTriggerStyles.Line />
        <HeaderMobileTriggerStyles.Line />
      </HeaderMobileTriggerStyles.Inner>
    </HeaderMobileTriggerStyles.Wrapper>
  );
};
