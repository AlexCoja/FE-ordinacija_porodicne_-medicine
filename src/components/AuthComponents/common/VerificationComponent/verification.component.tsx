import { Header } from '@/components/Home/Header';

// Types //
import { VerifcationComponentProps } from './verification.types';

// Styles //
import VerifcationComponentStyles, {
  CardWrapperStyleOverride,
  MainTitleStyleOverride,
  BodyTextStyleOverride,
  IconWrapperStyleOverride
} from './verification.styles';

export const VerificationComponent = ({
  icon,
  title,
  bodyText,
  verificationType,
  withHeader
}: VerifcationComponentProps) => {
  return (
    <VerifcationComponentStyles.MainContent>
      {withHeader ? <Header /> : null}
      <VerifcationComponentStyles.TopWrapper>
        <VerifcationComponentStyles.InnerWrapper maxWidth="lg">
          <VerifcationComponentStyles.CardWrapper sx={CardWrapperStyleOverride}>
            <VerifcationComponentStyles.IconWrapper
              sx={IconWrapperStyleOverride}
            >
              <VerifcationComponentStyles.AvatarWrapper
                verificationType={verificationType}
              >
                {icon}
              </VerifcationComponentStyles.AvatarWrapper>
            </VerifcationComponentStyles.IconWrapper>
            <VerifcationComponentStyles.MainTitle
              align="center"
              variant="h2"
              fontWeight="bold"
              sx={MainTitleStyleOverride}
            >
              {title}
            </VerifcationComponentStyles.MainTitle>
            <VerifcationComponentStyles.BodyText
              align="center"
              variant="h4"
              fontWeight="normal"
              maxWidth="sm"
              sx={BodyTextStyleOverride}
            >
              {bodyText}
            </VerifcationComponentStyles.BodyText>
          </VerifcationComponentStyles.CardWrapper>
        </VerifcationComponentStyles.InnerWrapper>
      </VerifcationComponentStyles.TopWrapper>
    </VerifcationComponentStyles.MainContent>
  );
};
