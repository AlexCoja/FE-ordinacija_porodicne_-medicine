// import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import diagramMob from '@/public/static/images/diagram-mob.svg';
import diagramDes from '@/public/static/images/diagram.svg';
export const TokensDiagram = () => {
  let windowWidth = window.innerWidth;
  let windowHeight = window.innerHeight;

  const [isPortrait, setIsPortrait] = useState(true);
  useEffect(() => {
    if (windowWidth > windowHeight) {
      setIsPortrait(false);
    } else {
      setIsPortrait(true);
    }
    window.addEventListener('resize', () => {
      windowWidth = window.innerWidth;
      windowHeight = window.innerHeight;
      if (windowWidth > windowHeight) {
        setIsPortrait(false);
      } else {
        setIsPortrait(true);
      }
    });
  });

  return <img src={isPortrait ? diagramMob : diagramDes} />;
};
