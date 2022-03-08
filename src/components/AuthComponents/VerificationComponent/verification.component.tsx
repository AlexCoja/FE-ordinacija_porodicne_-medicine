// Types //
import VerifcationComponentStyles from './verification.styles';

// Styles //
import { VerifcationComponentProps } from './verification.types';

export const VerificationComponent = ({
  icon,
  title,
  bodyText
}: VerifcationComponentProps) => {
  return (
    <VerifcationComponentStyles.Wrapper>
      <VerifcationComponentStyles.IconWrapper>
        {icon}
      </VerifcationComponentStyles.IconWrapper>
      <VerifcationComponentStyles.MainTitle>
        {title}
      </VerifcationComponentStyles.MainTitle>
      <VerifcationComponentStyles.BodyText>
        {bodyText}
      </VerifcationComponentStyles.BodyText>
    </VerifcationComponentStyles.Wrapper>
  );
};
