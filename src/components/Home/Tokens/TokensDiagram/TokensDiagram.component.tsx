import { useMediaQuery } from 'react-responsive';

import DiagramMobile from '@/public/static/images/updated-diagram-mobile.jpg';
import DiagramDesktop from '@/public/static/images/updated-diagram-desktop.jpg';

import TokensDiagramStyles from './TokensDiagram.styles';

export const TokensDiagram = () => {
  const isDesktopScreen = useMediaQuery({ query: '(min-width: 600px)' });

  return (
    <>
      {isDesktopScreen ? (
        <TokensDiagramStyles.DiagramImage src={DiagramDesktop} />
      ) : (
        <TokensDiagramStyles.DiagramImage src={DiagramMobile} />
      )}
    </>
  );
};
