export type VerifcationComponentProps = {
  icon?: JSX.Element;
  title?: string;
  bodyText?: string;
  verificationtype?: string;
  withHeader?: boolean;
  withButton?: boolean;
  buttonType?:
    | 'inherit'
    | 'primary'
    | 'secondary'
    | 'success'
    | 'error'
    | 'info'
    | 'warning';
  buttonText?: string;
  buttonLink?: string;
};
