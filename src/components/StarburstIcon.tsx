import React from 'react';

interface StarburstIconProps {
  className?: string;
  size?: number;
  color?: string;
  spin?: boolean;
}

export const StarburstIcon: React.FC<StarburstIconProps> = ({
  className = '',
  size = 20,
  color = '#F04432',
  spin = false,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${spin ? 'animate-spin' : ''} ${className}`}
      style={{ color }}
      aria-hidden="true"
    >
      {/* 16-ray rounded editorial starburst glyph inspired by reference */}
      <g fill="currentColor">
        <path d="M24 0C25.5 0 26.5 1.5 26.5 3V45C26.5 46.5 25.5 48 24 48C22.5 48 21.5 46.5 21.5 45V3C21.5 1.5 22.5 0 24 0Z" />
        <path d="M0 24C0 22.5 1.5 21.5 3 21.5H45C46.5 21.5 48 22.5 48 24C48 25.5 46.5 26.5 45 26.5H3C1.5 26.5 0 25.5 0 24Z" />
        <path d="M7.03 7.03C8.09 5.97 9.8 5.97 10.86 7.03L40.97 37.14C42.03 38.2 42.03 39.91 40.97 40.97C39.91 42.03 38.2 42.03 37.14 40.97L7.03 10.86C5.97 9.8 5.97 8.09 7.03 7.03Z" />
        <path d="M40.97 7.03C42.03 8.09 42.03 9.8 40.97 10.86L10.86 40.97C9.8 42.03 8.09 42.03 7.03 40.97C5.97 39.91 5.97 38.2 7.03 37.14L37.14 7.03C38.2 5.97 39.91 5.97 40.97 7.03Z" />
        <path d="M14.6 2.8C15.9 2.0 17.5 2.5 18.2 3.8L33.4 44.2C34.2 45.5 33.7 47.1 32.4 47.8C31.1 48.6 29.5 48.1 28.8 46.8L13.6 6.4C12.8 5.1 13.3 3.5 14.6 2.8Z" />
        <path d="M33.4 2.8C34.7 3.5 35.2 5.1 34.4 6.4L19.2 46.8C18.5 48.1 16.9 48.6 15.6 47.8C14.3 47.1 13.8 45.5 14.6 44.2L29.8 3.8C30.5 2.5 32.1 2.0 33.4 2.8Z" />
        <path d="M2.8 14.6C3.5 13.3 5.1 12.8 6.4 13.6L46.8 28.8C48.1 29.5 48.6 31.1 47.8 32.4C47.1 33.7 45.5 34.2 44.2 33.4L3.8 18.2C2.5 17.5 2.0 15.9 2.8 14.6Z" />
        <path d="M47.8 15.6C48.6 16.9 48.1 18.5 46.8 19.2L6.4 34.4C5.1 35.2 3.5 34.7 2.8 33.4C2.0 32.1 2.5 30.5 3.8 29.8L44.2 14.6C45.5 13.8 47.1 14.3 47.8 15.6Z" />
      </g>
    </svg>
  );
};
