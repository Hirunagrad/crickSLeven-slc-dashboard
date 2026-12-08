import PropTypes from 'prop-types';
import { styled } from '@mui/material/styles';

// crickSLeven mark: a glowing cricket ball with its seam.
export const Logo = styled((props) => {
  const { variant, ...other } = props;
  const seam = variant === 'light' ? '#0A0E27' : '#FFF4E0';

  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...other}
    >
      <defs>
        <radialGradient id="cs-ball" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FFD58A" />
          <stop offset="55%" stopColor="#FFB84D" />
          <stop offset="100%" stopColor="#E0782E" />
        </radialGradient>
        <radialGradient id="cs-glow" cx="50%" cy="50%" r="50%">
          <stop offset="60%" stopColor="#FFB84D" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFB84D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="21" cy="21" r="21" fill="url(#cs-glow)" />
      <circle cx="21" cy="21" r="14" fill="url(#cs-ball)" />
      <path d="M13.5 11.5 C 19 17, 19 25, 13.5 30.5" stroke={seam} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M28.5 11.5 C 23 17, 23 25, 28.5 30.5" stroke={seam} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <g stroke={seam} strokeWidth="1" strokeLinecap="round" opacity="0.8">
        <path d="M14.6 14.6 l1.6 -0.6" />
        <path d="M16.2 18.6 l1.6 -0.2" />
        <path d="M16.6 22.8 l1.6 0.2" />
        <path d="M15.6 26.9 l1.6 0.6" />
        <path d="M27.4 14.6 l-1.6 -0.6" />
        <path d="M25.8 18.6 l-1.6 -0.2" />
        <path d="M25.4 22.8 l-1.6 0.2" />
        <path d="M26.4 26.9 l-1.6 0.6" />
      </g>
    </svg>
  );
})``;

Logo.defaultProps = {
  variant: 'primary'
};

Logo.propTypes = {
  variant: PropTypes.oneOf(['light', 'primary'])
};
